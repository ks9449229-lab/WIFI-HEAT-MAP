const SUPABASE_URL = "https://axnplminvotpfhcgetcl.supabase.co";
const SUPABASE_KEY = "sb_publishable_d7-qHy28biz4t_5ZqXg18g_YRjCvgXh";

// VIT Bhopal Campus Center
const CAMPUS_CENTER = [23.0752, 76.8545];

// Calibrated Campus Locations: Map GPS + Building Image + Router Spot (X%, Y% on image)
const CAMPUS_LOCATIONS = [
  { name: "Lab Complex", lat: 23.078548, lng: 76.850152, image: "images/lab.png", routerX: 50, routerY: 50 },
  { name: "Architecture Block", lat: 23.078016, lng: 76.850189, image: "images/arch.png"[55], routerX: 50, routerY: 50 },
  { name: "AB1 (Academic Block 1)", lat: 23.077507, lng: 76.851412, image: "images/ab1.png", routerX: 50, routerY: 50 },
  { name: "Mayuri & Underbelly", lat: 23.077330, lng: 76.850576, image: "images/mayuri.png", routerX: 50, routerY: 50 },
  { name: "MPH & Morepeon", lat: 23.076237, lng: 76.849915, image: "images/mph.png", routerX: 50, routerY: 50 },
  { name: "Parcel Point", lat: 23.074855, lng: 76.850068, image: "images/parcel.png", routerX: 50, routerY: 50 },
  { name: "Open Audi", lat: 23.074291, lng: 76.850997, image: "images/audi.png", routerX: 50, routerY: 50 },
  { name: "GH1 (Girls Hostel 1)", lat: 23.075253, lng: 76.852504, image: "images/gh1.png", routerX: 50, routerY: 50 },
  { name: "GH2 - Wing 1", lat: 23.075220, lng: 76.853356, image: "images/gh2_1.png", routerX: 50, routerY: 50 },
  { name: "GH2 - Wing 2", lat: 23.075336, lng: 76.854101, image: "images/gh2_2.png", routerX: 50, routerY: 50 },
  { name: "AB2 (Academic Block 2)", lat: 23.073560, lng: 76.855783, image: "images/ab2.png", routerX: 50, routerY: 50 },
  { name: "Special Block", lat: 23.072406, lng: 76.857716, image: "images/special.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 1", lat: 23.075299, lng: 76.859915, image: "images/Block 1.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 2", lat: 23.072962, lng: 76.860133, image: "images/Block 2.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 3", lat: 23.073303, lng: 76.859479, image: "images/Block 3.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 4", lat: 23.073094, lng: 76.858707, image: "images/Block 4.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 5", lat: 23.073590, lng: 76.858879, image: "images/Block 5.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 6", lat: 23.072231, lng: 76.860069, image: "images/Block 6.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 7", lat: 23.073000, lng: 76.859450, image: "images/Block 7.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 8A", lat: 23.072551, lng: 76.858506, image: "images/Block 8A.png", routerX: 50, routerY: 50 },
  { name: "Boys Hostel Block 8B", lat: 23.072173, lng: 76.858854, image: "images/Block 8B.png", routerX: 50, routerY: 50 },
  { name: "Safal Mess", lat: 23.072344, lng: 76.859594, image: "images/safal.png", routerX: 50, routerY: 50 },
  { name: "Mayuri Mess", lat: 23.073502, lng: 76.860099, image: "images/mayuri_mess.png", routerX: 50, routerY: 50 }
];

let db = null;
try {
  if (window.supabase && SUPABASE_URL && SUPABASE_KEY) {
    db = window.supabase.createClient(SUPABASE_URL.trim(), SUPABASE_KEY.trim());
  }
} catch (err) {
  console.error("Supabase init error:", err);
}