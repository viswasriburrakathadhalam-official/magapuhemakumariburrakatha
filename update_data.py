import pathlib
p = pathlib.Path("data.js")
t = p.read_text(encoding="utf-8")
add = """

const OUTREACH_TARGETS = [
  { id: "annavaram", group: "Devasthanam", label: "Annavaram Devasthanam", email: "endow-eoanna@gov.in" },
  { id: "vijayawada", group: "Devasthanam", label: "Vijayawada Kanaka Durga Devasthanam", email: "endow-eosdmsd@gov.in" },
  { id: "tirupati", group: "Devasthanam", label: "Tirupati (TTD)", email: "helpdesk.ttd@tirumala.org" },
  { id: "simhachalam", group: "Devasthanam", label: "Simhachalam Devasthanam", email: "endow-eosvlnsd@gov.in" },
  { id: "bhimavaram", group: "Devasthanam", label: "Bhimavaram (Somarama)", email: "info@ourtemples.info" },
  { id: "kanchi", group: "Devasthanam", label: "Kanchi Kamakshi Devasthanam", email: "kamakshidevasthanam@gmail.com" },
  { id: "madurai", group: "Devasthanam", label: "Madurai Meenakshi Temple", email: "maduraimeenakshi@tnhrce.com" },
  { id: "kashi", group: "Devasthanam", label: "Kashi Vishwanath Temple Trust", email: "support@shrikashivishwanath.org" },
  { id: "ayodhya", group: "Devasthanam", label: "Ayodhya Ram Janmbhoomi Teerth Kshetra", email: "contact@srjbtkshetra.org" },
  { id: "moc", group: "Cultural Dept", label: "Ministry of Culture (Central)", email: "js-culture-candm@gov.in" },
  { id: "sczcc", group: "Cultural Dept", label: "South Central Zone Cultural Centre (SCZCC)", email: "director@sczcc.gov.in" },
  { id: "sna", group: "Cultural Dept", label: "Sangeet Natak Akademi (Drama)", email: "drama@sangeetnatak.gov.in" },
  { id: "ap-culture", group: "Cultural Dept", label: "AP Cultural / Shilparamam / Konaseema", email: "shilparamam.ap@gmail.com" },
  { id: "tg-culture", group: "Cultural Dept", label: "Telangana Dept. of Language ^& Culture", email: "info@tgdtculture.com" },
  { id: "ravindra-bharathi", group: "Cultural Dept", label: "Ravindra Bharathi, Hyderabad", email: "info@ravindrabharathi.online" }
];

function buildProgramEmailHref(targetEmail, programDetails) {
  var senderEmail = (typeof PORTAL_DATA !== "undefined" && PORTAL_DATA.email) ? PORTAL_DATA.email : "sriharshamagapu78@gmail.com";
  var subject = encodeURIComponent("Burrakatha Program Proposal - Viswasri Burrakadha Dhalam");
  var body = encodeURIComponent(
    "Namaskaram,\\n\\n" +
    "We would like to submit a Burrakatha performance proposal by Viswasri Burrakadha Dhalam, " +
    "led by Smt. Magapu Hemakumari ^(Empanelled Master Artist, Ministry of Culture, Govt. of India; " +
    "A-Grade AIR ^& Doordarshan Artist; Song ^& Drama Division, Ministry of Information ^& Broadcasting; " +
    "SCZCC Serial No. 36; AP Ugadi Puraskaram 2004^).\\n\\n" +
    programDetails + "\\n\\n" +
    "Regards,\\nPurna Veerendra Sriharsha Magapu\\nContact Email: " + senderEmail + "\\nPhones: +91 98663 58746 / +91 82477 62827"
  );
  return "mailto:" + encodeURIComponent(targetEmail) + "?subject=" + subject + "^&body=" + body;
}
"""
if "OUTREACH_TARGETS" not in t:
    p.write_text(t + add, encoding="utf-8")
print("data.js updated")
