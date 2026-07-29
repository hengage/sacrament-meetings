export type MeetingFormField =
  | "date"
  | "meetingType"
  | "presiding"
  | "conducting"
  | "announcements"
  | "openingHymnNumber"
  | "openingHymnTitle"
  | "openingPrayer"
  | "wardBusiness"
  | "stakeBusiness"
  | "sacramentHymnNumber"
  | "sacramentHymnTitle"
  | "speakers"
  | "closingHymnNumber"
  | "closingHymnTitle"
  | "closingPrayer";

export type MeetingFormState = {
  message: string;
  errors: Partial<Record<MeetingFormField, string[]>>;
};

export const initialMeetingFormState: MeetingFormState = {
  message: "",
  errors: {},
};
