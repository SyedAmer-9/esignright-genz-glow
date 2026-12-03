export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  related: string[];
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "are-e-signatures-legally-valid-in-india",
    title: "Are e-signatures legally valid in India? The plain-English version",
    excerpt:
      "Short answer: yes, for most business documents. Longer answer: it depends on the document and the method. Here is how the IT Act actually works.",
    category: "Legal",
    date: "2026-12-04",
    readMinutes: 5,
    related: [
      "digital-signature-vs-electronic-signature-india",
      "documents-you-cannot-e-sign-in-india",
    ],
    body: [
      {
        type: "p",
        text: "If you have ever sent a PDF to a vendor and wondered whether a typed name and a 'looks good, approved' email would survive a dispute, you are in good company. Most Indian teams ask this sooner or later, so here is the straight answer without the legal fog.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Yes. The Information Technology Act, 2000 (the IT Act) gives electronic records and electronic signatures legal standing in India. For everyday business documents like NDAs, offer letters, vendor agreements and internal approvals, signing electronically is accepted and widely used.",
      },
      { type: "h2", text: "The four sections worth knowing" },
      {
        type: "ul",
        items: [
          "Section 4: an electronic record gets the same legal recognition as a paper one.",
          "Section 3A: an electronic signature is recognised when the method is reliable and is one the law lists in its Second Schedule, such as Aadhaar e-KYC based eSign. Digital signatures under Section 3 are recognised too.",
          "Section 5: where the law asks for a signature, an electronic signature that meets those conditions satisfies the requirement.",
          "Section 10A: a contract is not invalid just because it was formed electronically.",
        ],
      },
      {
        type: "p",
        text: "So what makes a method 'reliable'? In plain terms: the signature must belong only to the signer, it must be under the signer's control at the time of signing, and any change to the signature or the document afterwards must be detectable.",
      },
      { type: "h2", text: "The honest part" },
      {
        type: "p",
        text: "There are two separate questions here. The first is whether a valid contract exists. Most contracts in India do not need a signature to be valid. They need an offer, acceptance and consent, and a signature is simply the usual way of showing consent.",
      },
      {
        type: "p",
        text: "The second question is how easily you can prove that consent later. Signing with Aadhaar eSign or a Digital Signature Certificate sits squarely inside the statutory framework. A simpler electronic signature backed by a detailed audit trail is how most teams handle day-to-day paperwork, and it is generally accepted for ordinary commercial documents. If the other side disputes it, though, you will want to show who signed, when, and that the document was not altered. That is where a good audit trail earns its keep.",
      },
      { type: "h2", text: "What courts look for" },
      {
        type: "p",
        text: "When a signature is challenged, the questions are refreshingly basic: who signed, when, from where, and was anything changed afterwards? Electronic records are admissible as evidence under the Bharatiya Sakshya Adhiniyam, 2023, which replaced the Indian Evidence Act from 1 July 2024. Section 63 asks for a certificate to accompany the electronic record. A system that logs signer details and timestamps automatically makes that conversation a lot shorter.",
      },
      { type: "h2", text: "Documents that need extra care" },
      {
        type: "p",
        text: "A few categories sit outside the IT Act or need extra steps. Wills and trusts are the clearest examples, and stamp duty can apply to some commercial documents. We cover those in our post on documents you cannot e-sign in India.",
      },
      {
        type: "callout",
        text: "This article is general information, not legal advice. For high-value or regulated documents, check with your own legal counsel.",
      },
    ],
  },
  {
    slug: "what-a-good-e-signature-audit-trail-looks-like",
    title: "What a good e-signature audit trail looks like",
    excerpt:
      "'They clicked yes' is not evidence. Here is what a proper audit trail records, and why it matters when a signature is disputed.",
    category: "Product",
    date: "2026-12-04",
    readMinutes: 4,
    related: [
      "are-e-signatures-legally-valid-in-india",
      "questions-to-ask-before-buying-an-e-signature-tool",
    ],
    body: [
      {
        type: "p",
        text: "Picture this. It is eight months after a vendor agreement was signed. The vendor now says nobody on their side agreed to the revised payment terms. You open your inbox and find a PDF and a message that says 'looks good'. Congratulations, you now have a debate instead of a document.",
      },
      { type: "h2", text: "What an audit trail is" },
      {
        type: "p",
        text: "An audit trail is the record that sits behind a signature. It answers the questions people ask when a signature is challenged: who signed, when, from where, on what device, and what happened to the document along the way.",
      },
      { type: "h2", text: "What a useful one records" },
      {
        type: "ul",
        items: [
          "Who: the signer's name and email address.",
          "When: timestamps for each step, from sent to viewed to signed.",
          "Where: the IP address and, where captured, the signer's location.",
          "How: the device and browser used to sign.",
          "Proof of presence: an optional photo captured at the time of signing.",
          "Who else touched it: which people on your team sent, viewed or downloaded the document.",
          "The result: the signed document, kept in a searchable place alongside its log.",
        ],
      },
      { type: "h2", text: "Why it matters in India" },
      {
        type: "p",
        text: "Indian law accepts electronic records as evidence. Under the Bharatiya Sakshya Adhiniyam, 2023, an electronic record can be admitted when the conditions in Section 63 are met, including a certificate. A clear, system-generated log gives you something solid to point to, instead of a pile of screenshots and good intentions.",
      },
      { type: "h2", text: "A one-minute test for your current tool" },
      {
        type: "p",
        text: "Open a signed document from the tool you use today and try to find out who signed, when, and from where. If it takes more than a minute, or the answer is 'probably Priya', you have found a gap.",
      },
      { type: "h2", text: "How eSignRight handles it" },
      {
        type: "p",
        text: "Every document signed on eSignRight comes with a complete audit trail, and that includes the Free plan. It records signer details, timestamps, IP and device, with optional location and photo capture when you want an extra layer of identity assurance.",
      },
      {
        type: "callout",
        text: "This article is general information, not legal advice.",
      },
    ],
  },
  {
    slug: "e-signature-checklist-for-hr-offer-letters",
    title: "Offer letters in minutes: an e-signature checklist for HR teams",
    excerpt:
      "Candidates go quiet, managers forget, and PDFs vanish into inboxes. A practical checklist for sending and tracking offer letters and onboarding paperwork.",
    category: "Use case",
    date: "2026-12-04",
    readMinutes: 4,
    related: [
      "what-a-good-e-signature-audit-trail-looks-like",
      "documents-you-cannot-e-sign-in-india",
    ],
    body: [
      {
        type: "p",
        text: "Few documents get chased as hard as an offer letter. The candidate is deciding, the manager is waiting, and HR is refreshing the inbox like it owes them money. Here is a checklist to make the whole thing calmer.",
      },
      { type: "h2", text: "Before you send" },
      {
        type: "ul",
        items: [
          "Build a template once. Place the signature, date and acceptance fields on your standard offer letter and reuse it for every hire.",
          "Decide the signing order. HR first and candidate second, or the other way round. Sequential signing keeps it tidy.",
          "Check what else the paperwork needs. If any document needs stamping under your state's rules, sort that before you collect signatures.",
        ],
      },
      { type: "h2", text: "While it is out" },
      {
        type: "ul",
        items: [
          "Turn on automatic reminders. A polite nudge after a day or two beats an awkward phone call.",
          "Watch the status. If the letter was viewed but not signed, the candidate probably has a question. Answer it before it becomes a rival offer.",
          "Keep it all in one place. Signed copies belong in a searchable repository, not scattered across five inboxes.",
        ],
      },
      { type: "h2", text: "After it is signed" },
      {
        type: "ul",
        items: [
          "Send copies where onboarding can find them. On paid plans, eSignRight can sync signed documents to Google Drive, OneDrive or Dropbox automatically.",
          "Download in bulk when you need it. On paid plans you can export completed documents in one go, which is handy for audits and a lot nicer than saving files one by one.",
          "Keep the audit trail with the document. If anyone asks later who agreed to what and when, the answer is already on file.",
        ],
      },
      { type: "h2", text: "Paperwork worth moving off paper" },
      {
        type: "ul",
        items: [
          "Offer and appointment letters",
          "NDAs and confidentiality agreements",
          "Policy acknowledgements and declarations",
          "Asset allocation and return forms",
          "Internal approvals",
        ],
      },
      {
        type: "p",
        text: "A free eSignRight account covers 10 documents a month, which is plenty to try this on your next few hires before you decide anything bigger.",
      },
    ],
  },
  {
    slug: "digital-signature-vs-electronic-signature-india",
    title:
      "Digital signature vs electronic signature vs Aadhaar eSign: what is the difference?",
    excerpt:
      "Three terms, one very common mix-up. Here is what each one means, how they differ, and which fits which document.",
    category: "Guide",
    date: "2026-12-04",
    readMinutes: 5,
    related: [
      "are-e-signatures-legally-valid-in-india",
      "questions-to-ask-before-buying-an-e-signature-tool",
    ],
    body: [
      {
        type: "p",
        text: "People say 'digital signature' and 'electronic signature' as if they mean the same thing. They do not. It is a bit like saying 'car' and 'hatchback'. One is the category, the other is a specific kind.",
      },
      { type: "h2", text: "Electronic signature: the big umbrella" },
      {
        type: "p",
        text: "In everyday use, an electronic signature is any electronic way of showing that someone agreed to a document. Typing a name, drawing a signature on a screen, ticking an 'I agree' box and signing with a verified identity all count in the casual sense. Under the IT Act the term is narrower: it means a reliable authentication technique that the law lists in its Second Schedule.",
      },
      { type: "h2", text: "Digital signature: the cryptographic one" },
      {
        type: "p",
        text: "A digital signature uses a Digital Signature Certificate (DSC) issued by a Certifying Authority licensed in India. It usually lives on a USB token or in a cloud-based certificate, protected by a PIN, and it uses cryptography so that any later change to the document can be detected. DSCs are common in company filings, tenders and tax portals.",
      },
      { type: "h2", text: "Aadhaar eSign: sign with your verified identity" },
      {
        type: "p",
        text: "Aadhaar eSign lets a person sign online after verifying through Aadhaar e-KYC, typically with an OTP sent to the mobile number linked to their Aadhaar. It is listed in the Second Schedule of the IT Act, it needs the signer's consent, and it works through authorised service providers. The signer does not need a USB token.",
      },
      { type: "h2", text: "How they compare" },
      {
        type: "ul",
        items: [
          "Simple electronic signature: quick, no special hardware, and only as strong as the identity checks and audit trail behind it. Suits NDAs, offer letters, vendor agreements and internal approvals.",
          "Digital signature (DSC): strong cryptographic proof, but it needs a certificate and often a token. Suits regulatory filings, tenders and formal submissions.",
          "Aadhaar eSign: identity verified through Aadhaar, no token needed. Suits cases where you want identity verified through a recognised method.",
        ],
      },
      { type: "h2", text: "So which one do you need?" },
      {
        type: "p",
        text: "Ask three questions. Does a regulator or the other party require a specific method? How much is at stake if the document is disputed? How quickly does it need to be signed? For most day-to-day business paperwork, a well-logged electronic signature does the job and saves everyone a week of chasing. For filings and formal submissions, use whatever the portal or regulator asks for.",
      },
      {
        type: "p",
        text: "eSignRight is built for that first group: everyday business documents, with signer location and photo capture, timestamps, and IP and device details recorded in an audit trail. If your document needs a DSC or Aadhaar eSign specifically, confirm the requirement with your counsel or the authority involved before you send it.",
      },
      {
        type: "callout",
        text: "This article is general information, not legal advice.",
      },
    ],
  },
  {
    slug: "documents-you-cannot-e-sign-in-india",
    title: "Documents you cannot e-sign in India, and what to do instead",
    excerpt:
      "E-signatures cover most business paperwork, but a few document types still need paper, stamping or extra steps. Here is the checklist.",
    category: "Legal",
    date: "2026-12-04",
    readMinutes: 4,
    related: [
      "are-e-signatures-legally-valid-in-india",
      "digital-signature-vs-electronic-signature-india",
    ],
    body: [
      {
        type: "p",
        text: "E-signing is wonderful right up until someone tries to e-sign a will. Then the law, politely, says no. Here is where the lines sit.",
      },
      { type: "h2", text: "What the IT Act leaves out" },
      {
        type: "p",
        text: "Section 1(4) of the IT Act says the Act does not apply to the documents listed in its First Schedule. Historically, that list covers:",
      },
      {
        type: "ul",
        items: [
          "Wills and other testamentary documents",
          "Trusts, as defined in the Indian Trusts Act, 1882",
          "Powers of attorney",
          "Negotiable instruments other than cheques, such as promissory notes and bills of exchange",
          "Contracts for the sale or conveyance of immovable property",
        ],
      },
      {
        type: "p",
        text: "The government can amend this list, and it has relaxed parts of it over the years, mainly for certain financial and regulated transactions. Wills and trusts are the clearest examples that still follow the traditional route. For the rest, check the current position before you send anything for e-signature.",
      },
      { type: "h2", text: "Stamp duty: the sneaky one" },
      {
        type: "p",
        text: "Some documents, such as rent agreements and certain commercial contracts, need to be stamped, and stamp duty rules are set state by state. Signing electronically does not remove that requirement. The practical route is to sort out the stamping first and collect signatures after. Rules differ by state, so check with your lawyer or the state stamp office before assuming an e-signature is enough.",
      },
      { type: "h2", text: "When the other side insists on a method" },
      {
        type: "p",
        text: "Banks, regulators, government portals and some courts have their own rules on how a document must be signed or submitted. If they say 'DSC only' or 'wet ink', that is the rule, however good your audit trail is.",
      },
      { type: "h2", text: "What is generally fine to e-sign" },
      {
        type: "p",
        text: "Everyday business documents are the sweet spot:",
      },
      {
        type: "ul",
        items: [
          "NDAs and confidentiality agreements",
          "Offer letters and appointment letters",
          "Vendor and service agreements (check stamp duty in your state)",
          "Internal approvals, policies and declarations",
          "Quotations, purchase orders and consent forms",
        ],
      },
      {
        type: "p",
        text: "When in doubt, a ten-minute chat with your lawyer is cheaper than a document that falls apart later.",
      },
      {
        type: "callout",
        text: "This article is general information, not legal advice. Rules change, so confirm the current position for your document and state.",
      },
    ],
  },
  {
    slug: "questions-to-ask-before-buying-an-e-signature-tool",
    title: "8 questions to ask before you buy an e-signature tool",
    excerpt:
      "Every pricing page looks friendly. These eight questions help you spot the differences that matter before you commit.",
    category: "Buyer's guide",
    date: "2026-12-04",
    readMinutes: 5,
    related: [
      "what-a-good-e-signature-audit-trail-looks-like",
      "digital-signature-vs-electronic-signature-india",
    ],
    body: [
      {
        type: "p",
        text: "Every e-signature tool says it is secure, legal and easy. Some of them are even telling the truth. Here are eight questions that cut through the brochure.",
      },
      { type: "h2", text: "1. What does the audit trail actually record?" },
      {
        type: "p",
        text: "Ask to see a real one. You want signer details, timestamps, IP and device, and ideally location. 'We keep logs' is not an answer.",
      },
      { type: "h2", text: "2. How is the signer's identity checked?" },
      {
        type: "p",
        text: "Email-only is fine for low-risk paperwork. For higher stakes, look for extra checks such as photo and location capture, or other verification options.",
      },
      { type: "h2", text: "3. Does it fit the way you actually sign?" },
      {
        type: "p",
        text: "Sequential or parallel signing, several documents in one request, reusable templates. Test it with your messiest real document, not the tidy demo one.",
      },
      {
        type: "h2",
        text: "4. Where does the data live, and can you host it yourself?",
      },
      {
        type: "p",
        text: "Ask about hosting, retention and exports. Some teams need a self-hosted option for full control of their data. India's DPDP Act is being phased in, with the full set of obligations due by around May 2027, so it is worth asking any vendor how they handle personal data.",
      },
      { type: "h2", text: "5. What happens to documents after signing?" },
      {
        type: "p",
        text: "Can you search them, download them in bulk and sync copies to your cloud drive? A document you cannot find again is just an expensive PDF.",
      },
      { type: "h2", text: "6. Can it connect to your other tools?" },
      {
        type: "p",
        text: "API and webhooks matter if you want signing to start from your CRM or HR system. Check whether they come with your plan or cost extra.",
      },
      { type: "h2", text: "7. What does support look like?" },
      {
        type: "p",
        text: "You will need help at 6 pm on the last day of the quarter. Find out who answers and how fast.",
      },
      { type: "h2", text: "8. What does it cost as your team grows?" },
      {
        type: "p",
        text: "Look at per-user pricing, document limits and which features sit behind higher tiers. A cheap plan that blocks the one feature you need is not cheap.",
      },
      { type: "h2", text: "How eSignRight answers these" },
      {
        type: "p",
        text: "The Free plan includes the full audit trail, so you can check question one yourself in a few minutes. Paid plans add team features, cloud drive sync and bulk download, and the Enterprise plan offers a self-hosted option. Book a demo and bring your messiest document.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
