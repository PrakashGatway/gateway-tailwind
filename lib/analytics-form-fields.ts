// Only these fields may be stored in visitor activity. Keep credentials,
// documents, identity numbers and financial information out of analytics.
export const leadFieldKeys = new Set([
  "name", "fullname", "firstname", "lastname", "email", "emailid",
  "phone", "mobile", "mobileno", "phonenumber", "whatsappnumber", "whatsappno",
  "city", "state", "country", "destination", "destinationcountry", "countrytostudy",
  "preferredcountry", "programlevel", "course", "coursesubject", "intake",
  "intakeyear", "testtype", "targetscore", "englishtestscore", "preferredtestdate",
  "service", "message", "query", "agreetocontact",
  "exam", "reason", "targetscore", "attempts", "examdate", "englishlevel",
  "profile", "batchtype", "notes", "englishproficiency", "englishtesttype",
  "ieltsscore", "studylevel", "nationality", "studypreference", "currentcountry",
  "countryinterested", "major", "specialization", "whatsappno",
]);

export function normalizeLeadFieldKey(name: string) {
  return name.toLowerCase().replace(/[^a-z]/g, "");
}
