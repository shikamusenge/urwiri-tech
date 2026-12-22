// To add Kinyarwanda: create `const rw: typeof en = {...}` and select by locale.
const en = {
  nav: [["Home","home"],["About Us","about"],["Our Solutions","solutions"],["Quick Apps","apps"],["Innovation","innovation"],["Contact","contact"]],
  slogan: "Growing Innovation From the Roots.",
  apps: [
    { id:"iot", name:"I.O.T", tag:"Internet of Things", status:"Explore Solution", text:"Innovative IoT technologies designed to connect devices, collect information, monitor systems, and enable smart automation." },
    { id:"procurement", name:"Procurement", tag:"", status:"Coming Soon", text:"A modern digital procurement solution designed to simplify purchasing, supplier management, and procurement workflows." },
    { id:"imihanda", name:"Imihanda", tag:"", status:"Ready", text:"A smart digital application focused on road-related information and technology-driven infrastructure solutions." },
    { id:"store", name:"Urwiri Store", tag:"", status:"Coming Soon", text:"A future digital marketplace for discovering technology products, devices, and innovative solutions." },
  ],
  features: [
    ["Internet of Things","Connected devices and intelligent technology solutions."],
    ["Smart Infrastructure","Technology supporting smarter infrastructure systems."],
    ["Digital Applications","Practical applications designed to solve real-world challenges."],
    ["Technology Innovation","Developing meaningful solutions for Rwanda and beyond."],
  ],
};
export default en;
export const config = {
  imihanda: process.env.NEXT_PUBLIC_IMIHANDA_URL || "https://imihanda.urwiri.site",
  iot: process.env.NEXT_PUBLIC_IOT_URL || "https://iot.urwiri.site",
  endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT,
  contacts: [
    ["Business email", process.env.NEXT_PUBLIC_EMAIL, "mailto:"],
    ["Phone", process.env.NEXT_PUBLIC_PHONE, "tel:"],
    ["WhatsApp", process.env.NEXT_PUBLIC_WHATSAPP_URL, ""],
    ["LinkedIn", process.env.NEXT_PUBLIC_LINKEDIN_URL, ""],
  ],
};
