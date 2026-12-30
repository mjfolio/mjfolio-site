// Land we own and are selling. Photos live in public/land/<slug>/.
export type Photo = { file: string; alt: string; w: number; h: number; contain?: boolean }; // contain: never crop (maps with text)

export type Listing = {
  slug: string;
  status: "available" | "pending" | "sold";
  title: string;
  location: string;
  apn: string;
  county: string;
  state: string;
  acres: number;
  cashPrice: number;
  docFee: number; // charged on top of cash price and owner-financing down payment
  terms: { down: number; monthly: number; months: number }; // down 0 = "$199 today" (doc fee only)
  promo?: { until: string; title: string; text: string }; // time-limited offer banner, hidden after `until`
  lat: number;
  lng: number;
  summary: string;
  description: string[];
  facts: [string, string][];
  corners: [string, number, number][]; // approximate, from the county parcel map (LandInvestor/PutnamCo/corners.py)
  nearby: [string, string][]; // driving distance
  photos: Photo[];
};

const drone = (file: string, alt: string): Photo => ({ file, alt, w: 1920, h: 1080 });
const aerial = (file: string, alt: string): Photo => ({ file, alt, w: 1920, h: 1280, contain: true });
const map = (file: string, alt: string): Photo => ({ file, alt, w: 1600, h: 1200, contain: true });
const phone = (file: string, alt: string): Photo => ({ file, alt, w: 1920, h: 1440 });

export const listings: Listing[] = [
  {
    slug: "interlachen-hudson-st",
    status: "available",
    title: "Wooded 0.23-acre lot on Hudson St",
    location: "Interlachen, FL 32148",
    apn: "12-10-24-4081-0690-0060",
    county: "Putnam",
    state: "FL",
    acres: 0.23,
    cashPrice: 9500,
    docFee: 199,
    terms: { down: 0, monthly: 209, months: 60 },
    promo: {
      until: "2027-01-01T00:00:00-05:00",
      title: "Holiday offer: $199 today, no payments until Feb 1",
      text: "Pay just the $199 doc fee now. Starting February 1: $209/mo x 60 months, no down payment. Offer ends January 1.",
    },
    lat: 29.6431,
    lng: -81.8472,
    summary:
      "Quiet, wooded homesite under live oaks and tall pines, with road frontage, outside the flood hazard area.",
    description: [
      "Own your own piece of Florida for $199 today, with $0 down. This 0.23-acre lot sits on Hudson St in Interlachen Lakes Estates, a rural neighborhood of wooded lots and scattered homes just outside the small town of Interlachen.",
      "The lot is covered in mature live oaks hung with Spanish moss, with tall pines and palmettos toward the back. It fronts a graded sand road, one lot in from Morrison Rd, and power lines run along the road nearby.",
      "It sits outside FEMA's flood hazard area (Zone X, minimal flood risk), so lenders don't require flood insurance. It's a good spot to build, bring a mobile home, or simply hold land in a growing part of North Central Florida, between Gainesville and Palatka.",
      "No HOA. Pay cash, or take it home with low monthly payments and no credit check.",
    ],
    facts: [
      ["Size", "0.23 acres (about 75 x 125 ft)"],
      ["County", "Putnam County, FL"],
      ["Parcel (APN)", "12-10-24-4081-0690-0060"],
      ["Legal", "Interlachen Lakes Ests Unit 22, Blk 69 Lot 6"],
      ["Road access", "About 75 ft of frontage on Hudson St, graded sand road"],
      ["Flood zone", "Outside the flood hazard area (Zone X, minimal risk)"],
      ["Power", "Power lines along the road nearby"],
      ["Water / sewer", "Well and septic needed"],
      ["Annual taxes", "About $90 (2025)"],
      ["HOA", "None"],
      ["Zoning", "R-2, Residential. Confirm your planned use with Putnam County Planning & Zoning"],
      ["Homes", "Site-built, modular and mobile homes are allowed uses, with county permits"],
      ["Setbacks", "Front 25 ft, sides 10 ft, rear 10 ft"],
      ["GPS (approx.)", "29.6431, -81.8472"],
    ],
    corners: [
      ["South", 29.642721, -81.847089],
      ["Southeast", 29.642820, -81.846908],
      ["North", 29.643113, -81.847115],
      ["Northwest", 29.642999, -81.847322],
    ],
    nearby: [
      ["Interlachen", "5 miles"],
      ["Palatka", "15 miles"],
      ["Keystone Heights", "18 miles"],
      ["Gainesville", "33 miles"],
      ["St. Augustine", "43 miles"],
    ],
    photos: [
      drone("01_aerial_lot.jpg", "Overhead drone view of the wooded lot along Hudson St"),
      { file: "02_parcel_map.jpg", alt: "Parcel map with the lot outlined in blue on Hudson St near Morrison Rd", w: 846, h: 744 },
      phone("09_oaks_frontage.jpg", "Live oaks with Spanish moss along the road frontage"),
      drone("03_aerial_hudson_st.jpg", "Aerial view looking down Hudson St"),
      drone("04_aerial_neighborhood.jpg", "Aerial view of the surrounding neighborhood and homes"),
      drone("07_drone_frontage.jpg", "Low drone view of the lot from the road"),
      drone("08_drone_frontage_pines.jpg", "Tall pines and palmettos along the frontage"),
      phone("10_live_oaks.jpg", "Large live oaks on the lot"),
      phone("11_frontage.jpg", "Road frontage on Hudson St"),
      phone("12_hudson_st.jpg", "Looking down Hudson St beside the lot"),
      phone("13_road_power.jpg", "Hudson St with power lines and a nearby home"),
      phone("14_road_edge.jpg", "Edge of the lot along the sand road"),
      drone("05_aerial_area.jpg", "Wide aerial view of the Interlachen area"),
      drone("06_aerial_pond_homes.jpg", "Nearby pond and homes in the neighborhood"),
    ],
  },
  {
    slug: "georgetown-paradise-lakes",
    status: "available",
    title: "0.23-acre lot near a private Lake George park",
    location: "Georgetown, FL 32139",
    apn: "07-13-27-7060-0040-0050",
    county: "Putnam",
    state: "FL",
    acres: 0.23,
    cashPrice: 9900,
    docFee: 199,
    terms: { down: 0, monthly: 219, months: 60 },
    promo: {
      until: "2027-01-01T00:00:00-05:00",
      title: "Holiday offer: $199 today, no payments until Feb 1",
      text: "Pay just the $199 doc fee now. Starting February 1: $219/mo x 60 months, no down payment. Offer ends January 1.",
    },
    lat: 29.38706,
    lng: -81.6161,
    summary:
      "Wooded lot in Paradise Lakes, about 2 miles from a members-only park on Lake George with a dock and boat ramp.",
    description: [
      "Own a piece of Old Florida lake country for $199 today, with $0 down. This 0.23-acre lot is in Paradise Lakes, a quiet rural community of wooded lots and scattered homes in Georgetown, on the east side of Putnam County.",
      "Owners in the community can use a private park of about 9 acres on Lake George, Florida's second-largest lake, with a dock, a boat ramp and camping. It's about 2 miles from the lot. Bring the boat for bass fishing, or just come out for the weekend.",
      "The lot sits on Northeast Terrace, about 74 x 134 ft, with homes nearby. It is in FEMA Flood Zone A, so building a home would need elevation work and flood insurance. It's best suited as a getaway or a long-term hold.",
      "The property owners association, Georgetown Cove POA, maintains the park. Reported dues are about $45 to $60 a year; confirm the current amount with the POA. Pay cash, or take it home with low monthly payments and no credit check.",
    ],
    facts: [
      ["Size", "0.23 acres (about 74 x 134 ft)"],
      ["County", "Putnam County, FL"],
      ["Parcel (APN)", "07-13-27-7060-0040-0050"],
      ["Legal", "Paradise Lakes Unit 1, Blk 4 Lot 5 (MB 5 P 29)"],
      ["Road access", "Northeast Terrace"],
      ["Lake access", "Private POA park on Lake George with dock, boat ramp and camping, about 2 miles away"],
      ["POA", "Georgetown Cove POA. Reported dues about $45 to $60 a year; confirm with the POA"],
      ["Flood zone", "Zone A (building needs elevation and flood insurance)"],
      ["Power", "Power at the road"],
      ["Water / sewer", "Well and septic needed"],
      ["Annual taxes", "About $51 (2025)"],
      ["Zoning", "R-2, Residential. Confirm your planned use with Putnam County Planning & Zoning"],
      ["Homes", "The county's R-2 zoning allows site-built, modular and mobile homes, and there are mobile homes on nearby lots. The POA's recorded restrictions prohibit mobile homes and require a 75 ft wide building plot on the lots they cover (this lot is about 74 ft wide). This lot isn't on the original 1984 list of covered lots, so confirm with the POA before planning a home"],
      ["GPS (approx.)", "29.38706, -81.61610"],
    ],
    corners: [
      ["Southwest", 29.386910, -81.616186],
      ["Southeast", 29.386912, -81.615953],
      ["Northeast", 29.387280, -81.615958],
      ["Northwest", 29.387279, -81.616192],
    ],
    nearby: [
      ["Lake George POA park", "2 miles"],
      ["Crescent City", "8 miles"],
      ["Welaka", "9 miles"],
      ["Palatka", "26 miles"],
      ["DeLand", "40 miles"],
      ["Daytona Beach", "54 miles"],
    ],
    photos: [
      aerial("02_aerial_lake_park.jpg", "Aerial map of Paradise Lakes showing the lot and the private lake park on Lake George"),
      aerial("01_aerial_lot.jpg", "Overhead aerial of the lot outlined on Northeast Terrace"),
      drone("05_drone_lot_outline.jpg", "Drone view of Northeast Terrace with the lot's approximate lines in yellow"),
      drone("06_drone_northeast_terr.jpg", "Drone view over the pines with the lot's approximate lines in yellow"),
      phone("07_northeast_terr_pines.jpg", "Tall pines along Northeast Terrace by the lot"),
      phone("08_road_access.jpg", "Northeast Terrace, the unpaved road to the lot"),
      phone("09_neighborhood_road.jpg", "Neighborhood road near the lot"),
      drone("04_3d_lot.jpg", "3D aerial illustration of the lot and nearby homes"),
      map("03_location_map.jpg", "Map of Georgetown, FL with distances to nearby cities"),
    ],
  },
  {
    slug: "interlachen-topper-st",
    status: "available",
    title: "Wooded 0.22-acre lot on Topper St",
    location: "Interlachen, FL 32148",
    apn: "24-09-24-4076-1410-0080",
    county: "Putnam",
    state: "FL",
    acres: 0.22,
    cashPrice: 8900,
    docFee: 199,
    terms: { down: 0, monthly: 199, months: 60 },
    promo: {
      until: "2027-01-01T00:00:00-05:00",
      title: "Holiday offer: $199 today, no payments until Feb 1",
      text: "Pay just the $199 doc fee now. Starting February 1: $199/mo x 60 months, no down payment. Offer ends January 1.",
    },
    lat: 29.70279,
    lng: -81.86196,
    summary: "Affordable wooded homesite in Interlachen Lakes Estates, with road frontage, outside the flood hazard area.",
    description: [
      "Our most affordable lot: $199 today, $0 down, then $199 a month. This 0.22-acre wooded lot fronts Topper St in Interlachen Lakes Estates, a rural neighborhood of wooded lots and scattered homes about 6 miles north of the town of Interlachen.",
      "The whole lot is outside FEMA's flood hazard area (Zone X, minimal flood risk), so lenders don't require flood insurance, and it's a good spot to build later, bring a mobile home, or simply hold land in North Central Florida, between Gainesville and Palatka.",
      "No HOA, and taxes are about $85 a year. An old private utility easement over the lot has been released of record, so the title is clean.",
      "Pay cash, or take it home with low monthly payments and no credit check.",
    ],
    facts: [
      ["Size", "0.22 acres (about 75 x 125 ft)"],
      ["County", "Putnam County, FL"],
      ["Parcel (APN)", "24-09-24-4076-1410-0080"],
      ["Legal", "Interlachen Lakes Estates, Frederick Town, Unit 17, Blk 141 Lot 8 (MB 5 P 27)"],
      ["Road access", "About 75 ft of frontage on Topper St, county sand road"],
      ["Flood zone", "Outside the flood hazard area (Zone X, minimal risk)"],
      ["Water / sewer", "Well and septic needed"],
      ["Annual taxes", "About $85 (2025)"],
      ["HOA", "None"],
      ["Easements", "Prior private utility easement released (OR 1803/1916)"],
      ["Zoning", "R-2, Residential. Confirm your planned use with Putnam County Planning & Zoning"],
      ["Homes", "Site-built, modular and mobile homes are allowed uses, with county permits"],
      ["Setbacks", "Front 25 ft, sides 10 ft, rear 10 ft"],
      ["GPS (approx.)", "29.70279, -81.86196"],
    ],
    corners: [
      ["Southeast", 29.702656, -81.861864],
      ["Northeast", 29.703000, -81.861867],
      ["Northwest", 29.702998, -81.862103],
      ["Southwest", 29.702655, -81.862100],
    ],
    nearby: [
      ["Interlachen", "8 miles"],
      ["Keystone Heights", "15 miles"],
      ["Palatka", "17 miles"],
      ["Gainesville", "34 miles"],
      ["St. Augustine", "45 miles"],
    ],
    photos: [
      aerial("01_aerial_lot.jpg", "Overhead aerial of the lot outlined on Topper St"),
      drone("04_drone_lot_outline.jpg", "Drone view over the treetops with the lot's approximate lines in yellow beside Topper St"),
      drone("05_drone_topper_st.jpg", "Drone view down Topper St with the lot's approximate lines in yellow"),
      phone("06_wooded_roadside.jpg", "Wooded roadside on Topper St near the lot"),
      phone("07_topper_st.jpg", "Topper St, a county sand road, near the lot"),
      phone("08_oak_across_road.jpg", "Large spreading oak across the road from the lot"),
      { file: "09_animal_track.jpg", alt: "Animal track in the sand on Topper St", w: 1446, h: 1920, contain: true },
      aerial("02_aerial_neighborhood.jpg", "Wide aerial of the wooded neighborhood around the lot"),
      map("03_location_map.jpg", "Map showing the lot north of Interlachen with distances to nearby towns"),
    ],
  },
];

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const photoSrc = (l: Listing, p: Photo) => `/land/${l.slug}/${p.file}`;

// "$199 today, then $209/mo" when there is no down payment; otherwise "$499 down + $249/mo".
export const financeShort = (l: Listing) =>
  l.terms.down === 0
    ? `${money(l.docFee)} today, then ${money(l.terms.monthly)}/mo`
    : `${money(l.terms.down)} down + ${money(l.terms.monthly)}/mo`;
export const financeDetail = (l: Listing) =>
  l.terms.down === 0
    ? `${money(l.docFee)} today, $0 down, ${l.terms.months} months. No credit check.`
    : `${money(l.terms.down)} down + ${money(l.docFee)} doc fee, ${l.terms.months} months. No credit check.`;
