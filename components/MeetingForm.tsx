"use client";

import { useActionState } from "react";
import {
  initialMeetingFormState,
  type MeetingFormState,
} from "@/lib/meeting-form-state";
import type { SacramentMeeting } from "@/lib/types";

type MeetingAction = (
  state: MeetingFormState,
  formData: FormData,
) => Promise<MeetingFormState>;

interface MeetingFormProps {
  action: MeetingAction;
  meeting?: SacramentMeeting;
  submitLabel: string;
}

const meetingTypeOptions: Array<{
  value: SacramentMeeting["meetingType"];
  label: string;
}> = [
  { value: "regular", label: "Regular Sacrament Meeting" },
  { value: "testimony", label: "Testimony Meeting" },
  { value: "stake", label: "Stake Meeting" },
  { value: "general", label: "General Conference" },
];

function formatAnnouncements(meeting?: SacramentMeeting) {
  return meeting?.announcements?.join("\n") ?? "";
}

function formatWardBusiness(meeting?: SacramentMeeting) {
  return meeting?.wardBusiness.map((item) => item.description).join("\n") ?? "";
}

function formatSpeakers(meeting?: SacramentMeeting) {
  return (
    meeting?.speakers
      .map((speaker) => `${speaker.name} | ${speaker.topic} | ${speaker.type}`)
      .join("\n") ?? ""
  );
}

export default function MeetingForm({
  action,
  meeting,
  submitLabel,
}: MeetingFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialMeetingFormState,
  );

  return (
    <form action={formAction} className="space-y-8" noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Meeting date" name="date" state={state}>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={meeting?.date ?? ""}
            aria-describedby="date-error"
            className="input"
            required
          />
        </Field>

        <Field label="Meeting type" name="meetingType" state={state}>
          <select
            id="meetingType"
            name="meetingType"
            defaultValue={meeting?.meetingType ?? "regular"}
            aria-describedby="meetingType-error"
            className="input"
            required
          >
            {meetingTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Presiding" name="presiding" state={state}>
          <input
            id="presiding"
            name="presiding"
            defaultValue={meeting?.presiding ?? ""}
            aria-describedby="presiding-error"
            className="input"
            required
          />
        </Field>

        <Field label="Conducting" name="conducting" state={state}>
          <input
            id="conducting"
            name="conducting"
            defaultValue={meeting?.conducting ?? ""}
            aria-describedby="conducting-error"
            className="input"
            required
          />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Opening hymn number" name="openingHymnNumber" state={state}>
          <input
            id="openingHymnNumber"
            name="openingHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.openingHymn.number ?? ""}
            aria-describedby="openingHymnNumber-error"
            className="input"
            required
          />
        </Field>

        <Field label="Opening hymn title" name="openingHymnTitle" state={state}>
          <input
            id="openingHymnTitle"
            name="openingHymnTitle"
            defaultValue={meeting?.openingHymn.title ?? ""}
            aria-describedby="openingHymnTitle-error"
            className="input"
            required
          />
        </Field>

        <Field label="Sacrament hymn number" name="sacramentHymnNumber" state={state}>
          <input
            id="sacramentHymnNumber"
            name="sacramentHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.sacramentHymn.number ?? ""}
            aria-describedby="sacramentHymnNumber-error"
            className="input"
            required
          />
        </Field>

        <Field label="Sacrament hymn title" name="sacramentHymnTitle" state={state}>
          <input
            id="sacramentHymnTitle"
            name="sacramentHymnTitle"
            defaultValue={meeting?.sacramentHymn.title ?? ""}
            aria-describedby="sacramentHymnTitle-error"
            className="input"
            required
          />
        </Field>

        <Field label="Closing hymn number" name="closingHymnNumber" state={state}>
          <input
            id="closingHymnNumber"
            name="closingHymnNumber"
            type="number"
            min="1"
            defaultValue={meeting?.closingHymn.number ?? ""}
            aria-describedby="closingHymnNumber-error"
            className="input"
            required
          />
        </Field>

        <Field label="Closing hymn title" name="closingHymnTitle" state={state}>
          <input
            id="closingHymnTitle"
            name="closingHymnTitle"
            defaultValue={meeting?.closingHymn.title ?? ""}
            aria-describedby="closingHymnTitle-error"
            className="input"
            required
          />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Opening prayer" name="openingPrayer" state={state}>
          <input
            id="openingPrayer"
            name="openingPrayer"
            defaultValue={meeting?.openingPrayer ?? ""}
            aria-describedby="openingPrayer-error"
            className="input"
            required
          />
        </Field>

        <Field label="Closing prayer" name="closingPrayer" state={state}>
          <input
            id="closingPrayer"
            name="closingPrayer"
            defaultValue={meeting?.closingPrayer ?? ""}
            aria-describedby="closingPrayer-error"
            className="input"
            required
          />
        </Field>
      </div>

      <Field label="Announcements" name="announcements" state={state}>
        <textarea
          id="announcements"
          name="announcements"
          rows={3}
          defaultValue={formatAnnouncements(meeting)}
          aria-describedby="announcements-help announcements-error"
          className="input"
        />
        <p id="announcements-help" className="mt-2 text-sm text-stone-500">
          Enter one announcement per line.
        </p>
      </Field>

      <Field label="Ward business" name="wardBusiness" state={state}>
        <textarea
          id="wardBusiness"
          name="wardBusiness"
          rows={3}
          defaultValue={formatWardBusiness(meeting)}
          aria-describedby="wardBusiness-help wardBusiness-error"
          className="input"
        />
        <p id="wardBusiness-help" className="mt-2 text-sm text-stone-500">
          Enter one ward business item per line.
        </p>
      </Field>

      <Field label="Speakers and musical numbers" name="speakers" state={state}>
        <textarea
          id="speakers"
          name="speakers"
          rows={5}
          defaultValue={formatSpeakers(meeting)}
          aria-describedby="speakers-help speakers-error"
          className="input"
          required
        />
        <p id="speakers-help" className="mt-2 text-sm text-stone-500">
          Use one line per item: Name | Topic | speaker. Use musical-number as
          the final value for a musical number.
        </p>
      </Field>

      <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
        <label htmlFor="stakeBusiness" className="flex items-center gap-3 font-semibold text-stone-900">
          <input
            id="stakeBusiness"
            name="stakeBusiness"
            type="checkbox"
            defaultChecked={meeting?.stakeBusiness ?? false}
            aria-describedby="stakeBusiness-error"
            className="size-5 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
          />
          Stake business is scheduled
        </label>
        <ErrorMessage name="stakeBusiness" state={state} />
      </div>

      {state.message ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" aria-live="polite">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-400"
      >
        {isPending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

function Field({
  children,
  label,
  name,
  state,
}: {
  children: React.ReactNode;
  label: string;
  name: keyof MeetingFormState["errors"];
  state: MeetingFormState;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-bold text-stone-900">
        {label}
      </label>
      {children}
      <ErrorMessage name={name} state={state} />
    </div>
  );
}

function ErrorMessage({
  name,
  state,
}: {
  name: keyof MeetingFormState["errors"];
  state: MeetingFormState;
}) {
  const errors = state.errors[name];

  return (
    <div id={`${name}-error`} aria-live="polite" className="mt-2 min-h-5 text-sm text-red-700">
      {errors?.map((error) => <p key={error}>{error}</p>)}
    </div>
  );
}
