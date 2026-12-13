import { CalendarDays, HandHeart, Leaf } from "lucide-react";

const devanagariBody = { fontFamily: "'Mukta', 'Poppins', sans-serif" } as const;
const devanagariHeading = { fontFamily: "'Tiro Devanagari Marathi', 'Poppins', serif" } as const;

const updates = [
  {
    date: "रविवार, १३ डिसेंबर २०२६",
    title: "🦌🌿 आपुलकीचा हरित रविवार 🌱🦌",
    paragraphs: [
      "निसर्ग आणि मूल्यवान जीवांप्रती असलेली बांधिलकी जपत, आज रविवार, दि. १३/१२ रोजी माणकेश्वर रोडवरील वृक्षांना पाणी देण्यात आले. सोबतच वन्यजीवांसाठी पाणवठ्याची स्वच्छता करून पाणी साठवण्यात आले, जेणेकरून पशुपक्षांची तहान भागेल आणि त्यांना निवांतपणा मिळेल.",
      "सकाळचा आपला मौल्यवान वेळ निसर्गसेवेसाठी दिल्याबद्दल सर्व सदस्यांचे हार्दिक आभार आणि खूप खूप धन्यवाद!",
    ],
    signature: "विनंती,\nआपुलकी सोशल फाउंडेशन 🌿🌿",
  },
];

const LatestUpdates = () => {
  return (
    <section
      id="latest-updates"
      className="py-20 bg-gradient-to-b from-primary/5 via-background to-background"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            style={devanagariBody}
          >
            <Leaf className="h-4 w-4" />
            ताज्य्ा बāतम्य्ा
          </span>
          <h2
            className="mt-4 text-3xl md:text-5xl font-bold text-foreground"
            style={devanagariHeading}
          >
            नवīनतम अपडेट्स
          </h2>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          {updates.map((update, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg"
            >
              <div className="flex flex-col gap-4 border-b border-border bg-primary/5 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  style={devanagariBody}
                >
                  <CalendarDays className="h-4 w-4" />
                  {update.date}
                </span>
                <span
                  className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-xs font-semibold text-secondary"
                  style={devanagariBody}
                >
                  <Leaf className="h-3.5 w-3.5" />
                  वृक्षसेवā
                </span>
              </div>

              <div className="px-6 py-8 sm:px-10">
                <h3
                  className="text-2xl md:text-3xl font-bold text-foreground leading-snug"
                  style={devanagariHeading}
                >
                  {update.title}
                </h3>

                <div className="mt-6 space-y-4">
                  {update.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-base md:text-lg leading-relaxed text-muted-foreground"
                      style={devanagariBody}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex items-start gap-3 border-t border-dashed border-border pt-6">
                  <HandHeart className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <p
                    className="whitespace-pre-line text-base font-semibold text-foreground"
                    style={devanagariBody}
                  >
                    {update.signature}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestUpdates;
