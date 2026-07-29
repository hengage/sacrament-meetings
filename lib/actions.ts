'use server';

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  addMeeting,
  deleteMeeting as deleteMeetingRecord,
  updateMeeting as updateMeetingRecord,
} from "@/lib/meetings-db";
import type { SacramentMeeting } from "@/lib/types";

export type MeetingFormState = {
  message: string;
  errors: Partial<Record<MeetingFormField, string[]>>;
};

type MeetingFormField =
  | "date"
  | "meetingType"
  | "presiding"
  | "conducting"
  | "announcements"
  | "openingHymnNumber"
  | "openingHymnTitle"
  | "openingPrayer"
  | "wardBusiness"
  | "sacramentHymnNumber"
  | "sacramentHymnTitle"
  | "speakers"
  | "closingHymnNumber"
  | "closingHymnTitle"
  | "closingPrayer";

export const initialMeetingFormState: MeetingFormState = {
  message: "",
  errors: {},
};

const MeetingFormSchema = z.object({
  date: z.string().min(1, "Choose a meeting date."),
  meetingType: z.enum(["testimony", "regular", "stake", "general"], {
    error: "Choose a meeting type.",
  }),
  presiding: z.string().min(2, "Enter the presiding leader."),
  conducting: z.string().min(2, "Enter the conducting leader."),
  announcements: z.string().optional(),
  openingHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  openingHymnTitle: z.string().min(2, "Enter the opening hymn title."),
  openingPrayer: z.string().min(2, "Enter the opening prayer name."),
  wardBusiness: z.string().optional(),
  stakeBusiness: z.boolean(),
  sacramentHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  sacramentHymnTitle: z.string().min(2, "Enter the sacrament hymn title."),
  speakers: z.string().min(2, "Enter at least one speaker or musical number."),
  closingHymnNumber: z.coerce.number().int().positive("Enter a valid hymn number."),
  closingHymnTitle: z.string().min(2, "Enter the closing hymn title."),
  closingPrayer: z.string().min(2, "Enter the closing prayer name."),
});

function parseLines(value = "") {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseWardBusiness(value = ""): SacramentMeeting["wardBusiness"] {
  return parseLines(value).map((description) => ({ description }));
}

function parseSpeakers(value: string): SacramentMeeting["speakers"] {
  return parseLines(value).map((line) => {
    const [name = "", topic = "", type = "speaker"] = line
      .split("|")
      .map((part) => part.trim());

    return {
      name,
      topic,
      type: type === "musical-number" ? "musical-number" : "speaker",
    };
  });
}

function formDataToRawObject(formData: FormData) {
  return {
    date: formData.get("date"),
    meetingType: formData.get("meetingType"),
    presiding: formData.get("presiding"),
    conducting: formData.get("conducting"),
    announcements: formData.get("announcements"),
    openingHymnNumber: formData.get("openingHymnNumber"),
    openingHymnTitle: formData.get("openingHymnTitle"),
    openingPrayer: formData.get("openingPrayer"),
    wardBusiness: formData.get("wardBusiness"),
    stakeBusiness: formData.get("stakeBusiness") === "on",
    sacramentHymnNumber: formData.get("sacramentHymnNumber"),
    sacramentHymnTitle: formData.get("sacramentHymnTitle"),
    speakers: formData.get("speakers"),
    closingHymnNumber: formData.get("closingHymnNumber"),
    closingHymnTitle: formData.get("closingHymnTitle"),
    closingPrayer: formData.get("closingPrayer"),
  };
}

function toMeetingInput(data: z.infer<typeof MeetingFormSchema>): Omit<SacramentMeeting, "id"> {
  return {
    date: data.date,
    meetingType: data.meetingType,
    presiding: data.presiding,
    conducting: data.conducting,
    announcements: parseLines(data.announcements),
    openingHymn: {
      number: data.openingHymnNumber,
      title: data.openingHymnTitle,
    },
    openingPrayer: data.openingPrayer,
    wardBusiness: parseWardBusiness(data.wardBusiness),
    stakeBusiness: data.stakeBusiness,
    sacramentHymn: {
      number: data.sacramentHymnNumber,
      title: data.sacramentHymnTitle,
    },
    speakers: parseSpeakers(data.speakers),
    closingHymn: {
      number: data.closingHymnNumber,
      title: data.closingHymnTitle,
    },
    closingPrayer: data.closingPrayer,
  };
}

function validateMeetingForm(formData: FormData): MeetingFormState | Omit<SacramentMeeting, "id"> {
  const validatedFields = MeetingFormSchema.safeParse(formDataToRawObject(formData));

  if (!validatedFields.success) {
    return {
      message: "Please fix the highlighted fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  return toMeetingInput(validatedFields.data);
}

export async function createMeeting(
  _prevState: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  const validatedMeeting = validateMeetingForm(formData);

  if ("errors" in validatedMeeting) {
    return validatedMeeting;
  }

  try {
    await addMeeting(validatedMeeting);
  } catch (error) {
    console.error("Failed to create meeting", error);
    throw new Error("Unable to create the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}

export async function updateMeeting(
  id: number,
  _prevState: MeetingFormState,
  formData: FormData,
): Promise<MeetingFormState> {
  const validatedMeeting = validateMeetingForm(formData);

  if ("errors" in validatedMeeting) {
    return validatedMeeting;
  }

  try {
    const meeting = await updateMeetingRecord(id, validatedMeeting);

    if (!meeting) {
      return {
        message: "Meeting not found. It may have already been deleted.",
        errors: {},
      };
    }
  } catch (error) {
    console.error(`Failed to update meeting ${id}`, error);
    throw new Error("Unable to update the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  revalidatePath(`/meetings/${id}`);
  redirect("/meetings");
}

export async function deleteMeeting(id: number): Promise<void> {
  try {
    await deleteMeetingRecord(id);
  } catch (error) {
    console.error(`Failed to delete meeting ${id}`, error);
    throw new Error("Unable to delete the meeting. Please try again.");
  }

  revalidatePath("/meetings");
  redirect("/meetings");
}
