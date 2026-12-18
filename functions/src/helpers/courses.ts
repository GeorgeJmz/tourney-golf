export interface TeeBox {
  color: string;
  id: string;
  length: string;
}

export interface GolfCourse {
  id: string;
  name: string;
  address: string;
  distance: string;
  teeBoxes: TeeBox[];
  detail?: ICourseDetail;
}

export interface GolfCoursesResponse {
  courses: GolfCourse[];
}

export interface ICourseDetail {
  distance: Array<number>;
  hcp: Array<number>;
  par: Array<number>;
  in: Array<number>;
  out: Array<number>;
  total: Array<number>;
}

export interface ICoursesDetail {
  [key: string]: ICourseDetail;
}

export const getCourses = (): GolfCoursesResponse => ({
  courses: [
    {
      id: "AdmiralBakerNorth",
      name: "Admiral Baker North",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueAdmiralBakerNorth",
          color: "Blue",
          length: "6869",
        },
      ],
    },
    {
      id: "AndalusiaCountryClub",
      name: "Andalusia Country Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueAndalusiaCountryClub",
          color: "Blue",
          length: "7075",
        },
      ],
    },
    {
      id: "ArrowoodGolfCourse",
      name: "Arrowood Golf Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "AceArrowoodGolfCourse",
          color: "Ace",
          length: "6292",
        },
      ],
    },
    {
      id: "BalboaParkGolfCourse",
      name: "Balboa Park Golf Course",
      address: "2600 Golf Course Dr. San Diego, CA 92102",
      distance: "",
      teeBoxes: [
        {
          id: "BlueBalboaParkGolfCourse",
          color: "Blue",
          length: "6339",
        },
        {
          id: "WhiteBalboaParkGolfCourse",
          color: "White",
          length: "5835",
        },
      ],
    },
    {
      id: "BajamarGolfResort",
      name: "Bajamar Golf Resort",
      address: "Km. 77.5 Toll Road Tijuana Ensenada, BC Mexico",
      distance: "",
      teeBoxes: [
        {
          id: "BlueBajamarGolfResort",
          color: "Blue",
          length: "6569",
        },
        {
          id: "WhiteBajamarGolfResort",
          color: "White",
          length: "6036",
        },
      ],
    },
    {
      id: "BonitaGolfCourse",
      name: "Bonita Golf Course",
      address: "5540 Clubhouse Dr, Chula Vista, CA, USA",
      distance: "2.5 miles",
      teeBoxes: [
        {
          id: "BonitaGolfCourseBlack",
          color: "Black",
          length: "69 / 118, 6150",
        },
        {
          id: "BonitaGolfCourseWhite",
          color: "White",
          length: "67.3 / 114, 5758",
        },
      ],
    },
    {
      id: "CarltonOaksCountryClub",
      name: "Carlton Oaks Country Club",
      address: "9200 Inwood Dr, Santee, CA 92071",
      distance: "",
      teeBoxes: [
        {
          id: "BlueCarltonOaksCountryClub",
          color: "Blue",
          length: "6700",
        },
        {
          id: "GreenCarltonOaksCountryClub",
          color: "Green",
          length: "6320",
        },
      ],
    },
    {
      id: "ChulaVistaGolfCourse",
      name: "Chula Vista Golf Course",
      address: "4475 Bonita Road, CA 91902",
      distance: "",
      teeBoxes: [
        {
          id: "BackChulaVistaGolfCourse",
          color: "Back",
          length: "6323",
        },
      ],
    },
    {
      id: "CoronadoMunicipal",
      name: "Coronado Municipal Golf Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueCoronadoMunicipal",
          color: "Blue",
          length: "6596",
        },
      ],
    },
    {
      id: "ClubCampestreTijuana",
      name: "Club Campestre Tijuana",
      address: "Blvd. Agua Caliente 11311, Aviacion, 22020 Tijuana, B.C.",
      distance: "3.5 miles",
      teeBoxes: [
        {
          id: "BlackTijuana",
          color: "Black",
          length: "6878",
        },
        {
          id: "BlueTijuana",
          color: "Blue",
          length: "6523",
        },
        {
          id: "WhiteTijuana",
          color: "White",
          length: "6138",
        },
      ],
    },
    {
      id: "CottonwoodGolfClub",
      name: "Cottonwood Golf Club",
      address: "3121 Willow Glen Drive, El Cajon, CA 92019",
      distance: "",
      teeBoxes: [
        {
          id: "BlackCottonwoodGolfClub",
          color: "Black",
          length: "6736",
        },
        {
          id: "WhiteCottonwoodGolfClub",
          color: "White",
          length: "6413",
        },
      ],
    },
    {
      id: "DanzanteBay",
      name: "Danzantes Bay",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueDanzanteBay",
          color: "Blue",
          length: "6141"
        }
      ],
    },
    {
      id: "DiamanteDunesCourse",
      name: "Diamante Dunes Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "DiamanteDunesCourseTee1",
          color: "Tee 1",
          length: "7022",
        },
        {
          id: "DiamanteDunesCourseTee2",
          color: "Tee II",
          length: "6536",
        },
        {
          id: "DiamanteDunesCourseTee3",
          color: "Tee III",
          length: "6099",
        },
      ],
    },
    {
      id: "DelMarCountryClub",
      name: "Del Mar Country Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueDelMarCountryClub",
          color: "Blue",
          length: "6959",
        },
        {
          id: "WhiteDelMarCountryClub",
          color: "White",
          length: "6527",
        },
      ],
    },
    {
      id: "ElTigreGolfClub",
      name: "El Tigre Golf Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueElTigreGolfClub",
          color: "Blue",
          length: "6624"
        }
      ],
    },
    {
      id: "EnagicGolfClubatEastlake",
      name: "Enagic Golf Club at Eastlake",
      address: "2375 Clubhouse Dr, Chula Vista, CA 91915, Estados Unidos",
      distance: "3.5 miles",
      teeBoxes: [
        // {
        //   id: "PGATees",
        //   color: "PGA Tees",
        //   length: "73.4, 7107",
        // },
        {
          id: "BlackTees",
          color: "Black Tees",
          length: "71.5/130, 6606",
        },
        {
          id: "BlueTees",
          color: "Blue Tees",
          length: "70.0/127, 6224",
        },
        {
          id: "WhiteTees",
          color: "White Tees",
          length: "68.2/122, 5834",
        },
      ],
    },
    {
      id: "FossilTrace",
      name: "Fossil Trace Golf Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueFossilTrace",
          color: "Blue Fossil Trace",
          length: "6241",
        },
      ],
    },
    {
      id: "IndianWellsCelebrity",
      name: "Indian Wells Golf Resort / Celebrity Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueIndianWellsCelebrity",
          color: "Blue",
          length: "6642",
        },
      ],
    },
    {
      id: "LaJollaCountryClub",
      name: "La Jolla Country Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "LaJollaCountryClubBlue",
          color: "Blue",
          length: "6956",
        },
      ],
    },
    {
      id: "MaderasGolfClub",
      name: "Maderas Golf Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "maderasGolfClubMaderas",
          color: "Maderas",
          length: "6856",
        },
        {
          id: "maderasGolfClubBlue",
          color: "Blue",
          length: "6670",
        },
      ],
    },
    {
      id: "MarriottShadowRidge",
      name: "Marriott Shadow Ridge",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "GreenMarriottShadowRidge",
          color: "Green",
          length: "6621",
        },
      ],
    },
    {
      id: "MissionTrailsGolfCourse",
      name: "Mission Trails Golf Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "MissionTrailsGolfCourseBack",
          color: "Back",
          length: "5940",
        },
        {
          id: "MissionTrailsGolfCourseMiddle",
          color: "Middle",
          length: "5515",
        },
      ],
    },
    {
      id: "MtWoodson",
      name: "Mt. Woodson",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "MtWoodsonBlue",
          color: "Blue",
          length: "5764",
        },
        {
          id: "MtWoodsonWhite",
          color: "White",
          length: "5399",
        },
      ],
    },
    {
      id: "nativeOaks",
      name: "Native Oaks",
      address: "14616 Woods Valley Road Valley Center, CA 92082",
      distance: "",
      teeBoxes: [
        {
          id: "nativeOaksBlack",
          color: "Black",
          length: "6707",
        },
        {
          id: "nativeOaksBlue",
          color: "Blue",
          length: "6315",
        },
      ],
    },
    {
      id: "RamsHillGolfClub",
      name: "Rams Hill Golf Club",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "GoldRamsHillGolfClub",
          color: "Gold",
          length: "6826",
        },
      ],
    },
    {
      id: "RiverwalkGolfClub",
      name: "Riverwalk Golf Club",
      address: "1150 Fashion Valley Rd, San Diego, CA 92108",
      distance: "",
      teeBoxes: [
        {
          id: "BackRiverwalkGolfClub",
          color: "Back",
          length: "6550",
        },
        {
          id: "MiddleRiverwalkGolfClub",
          color: "Middle",
          length: "6156",
        },
      ],
    },
    {
      id: "sanDiegoCountry",
      name: "San Diego Country Club",
      address: "88 L Street, Chula Vista, CA 91911",
      distance: "",
      teeBoxes: [
        {
          id: "BlackSanDiegoCountry",
          color: "Black",
          length: "7033",
        },
        {
          id: "BlueSanDiegoCountry",
          color: "Blue",
          length: "6684",
        },
        {
          id: "WhiteSanDiegoCountry",
          color: "White",
          length: "6354",
        },
        // {
        //   id: "SilverSanDiegoCountry",
        //   color: "Silver",
        //   length: "6021",
        // },
        // {
        //   id: "RedSanDiegoCountry",
        //   color: "Red",
        //   length: "5637",
        // },
        // {
        //   id: "GreenSanDiegoCountry",
        //   color: "Green",
        //   length: "5385",
        // },
        // {
        //   id: "GoldSanDiegoCountry",
        //   color: "Gold",
        //   length: "4957",
        // },
      ],
    },
    {
      id: "SanVicenteGolfCourse",
      name: "San Vicente Golf Course",
      address: "24157 San Vicente Rd, San Diego Country Estates, CA 92065",
      distance: "",
      teeBoxes: [
        {
          id: "BlackSanVicenteGolfCourse",
          color: "Black",
          length: "6704",
        },
        {
          id: "WhiteSanVicenteGolfCourse",
          color: "White",
          length: "6346",
        },
      ],
    },
    {
      id: "theGolfClubOfCalifornia",
      name: "The Golf Club of California",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueTheGolfClubOfCalifornia",
          color: "Blue",
          length: "6500",
        },
      ],
    },
    {
      id: "theLinksAtLakehouse",
      name: "The Links at Lakehouse",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "blueLinksAtLakehouse",
          color: "Blue",
          length: "6398",
        },
        {
          id: "whiteLinksAtLakehouse",
          color: "White",
          length: "6146",
        },
      ],
    },
    {
      id: "oakGlen",
      name: "Singing Hills / Oak Glen",
      address: "3007 Dehesa Rd, El Cajon, CA 92019",
      distance: "",
      teeBoxes: [
        {
          id: "BlueOak",
          color: "Blue",
          length: "6820",
        },
        {
          id: "RedOak",
          color: "Red",
          length: "5359",
        },
        {
          id: "WhiteOak",
          color: "White",
          length: "6186",
        },
      ],
    },
    {
      id: "PalaMesa",
      name: "Pala Mesa Golf & Resort",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "PalaMesaBlue",
          color: "Blue",
          length: "6138",
        },
      ],
    },
    {
      id: "RanchoBernardoInn",
      name: "Rancho Bernardo Inn",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueRanchoBernardoInn",
          color: "Blue",
          length: "6272",
        },
      ],
    },
    {
      id: "RedhawkGolfCourse",
      name: "Redhawk Golf Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueRedhawkGolfCourse",
          color: "Blue",
          length: "6287"
        }
      ],
    },
    {
      id: "SingingHillsWillowGlen",
      name: "Singing Hills / Willow Glen",
      address: "3199 Stonefield Dr, Jamul, CA 91935",
      distance: "",
      teeBoxes: [
        {
          id: "BlueSingingHillsWillowGlen",
          color: "Blue",
          length: "6651",
        },
        {
          id: "WhiteSingingHillsWillowGlen",
          color: "White",
          length: "6200",
        },
      ],
    },
    {
      id: "SteelCanyonGolfClubCanyonRanch",
      name: "Steel Canyon Golf Club / Canyon - Ranch",
      address: "3199 Stonefield Dr, Jamul, CA 91935",
      distance: "",
      teeBoxes: [
        {
          id: "BlueSteelCanyonGolfClubCanyonRanch",
          color: "Blue",
          length: "6432",
        },
        {
          id: "WhiteSteelCanyonGolfClubCanyonRanch",
          color: "White",
          length: "6196",
        },
      ],
    },
    {
      id: "SteelCanyonGolfClubRanchVineyard",
      name: "Steel Canyon Golf Club / Ranch - Vineyard",
      address: "3199 Stonefield Dr, Jamul, CA 91935",
      distance: "",
      teeBoxes: [
        {
          id: "BlueSteelCanyonGolfClubRanchVineyard",
          color: "Blue",
          length: "6456",
        },
        {
          id: "WhiteSteelCanyonGolfClubRanchVineyard",
          color: "White",
          length: "5618",
        },
      ],
    },
    {
      id: "SteelCanyonGolfClubVineyardCanyon",
      name: "Steel Canyon Golf Club / Vineyard - Canyon",
      address: "3199 Stonefield Dr, Jamul, CA 91935",
      distance: "",
      teeBoxes: [
        {
          id: "BlueSteelCanyonGolfClubVineyardCanyon",
          color: "Blue",
          length: "6144",
        },
        {
          id: "WhiteSteelCanyonGolfClubVineyardCanyon",
          color: "White",
          length: "5903",
        },
      ],
    },
    {
      id: "TorreyPinesGolfCourseSouth",
      name: "Torrey Pines Golf Course - South",
      address: "11480 N Torrey Pines Rd, La Jolla, CA 92037",
      distance: "",
      teeBoxes: [
        {
          id: "GreenTorreyPinesGolfCourseSouth",
          color: "Green",
          length: "6635",
        },
        {
          id: "WhiteTorreyPinesGolfCourseSouth",
          color: "White",
          length: "6145",
        },
      ],
    },
    {
      id: "TorreyPinesGolfCourseNorth",
      name: "Torrey Pines Golf Course - North",
      address: "11480 N Torrey Pines Rd, La Jolla, CA 92037",
      distance: "",
      teeBoxes: [
        {
          id: "GreenTorreyPinesGolfCourseNorth",
          color: "Green",
          length: "6346",
        },
        {
          id: "GoldTorreyPinesGolfCourseNorth",
          color: "Gold",
          length: "5851",
        },
      ],
    },
    {
      id: "TheVineyard",
      name: "The Vineyard",
      address: "925 San Pasqual Rd, Escondido, CA 92025, Estados Unidos",
      distance: "",
      teeBoxes: [
        {
          id: "BlueTheVineyard",
          color: "Blue",
          length: "6247",
        },
      ],
    },
    {
      id: "VidantaGregNorman",
      name: "Vidanta - Greg Norman Golf Course",
      address: "",
      distance: "",
      teeBoxes: [
        {
          id: "BlueVidantaGregNorman",
          color: "Blue",
          length: "6793"
        }
      ],
    }
  ],
});

export const getCourseDetail = (id: string): ICourseDetail => {
  const details: ICoursesDetail = {
    BlueAdmiralBakerNorth: {
      distance: [
        507, 338, 408, 405, 360, 556, 195, 403, 199, 318, 426, 436, 441, 186,
        522, 380, 227, 562,
      ],
      hcp: [17, 5, 13, 3, 15, 7, 9, 1, 11, 18, 8, 4, 2, 14, 16, 6, 12, 10],
      par: [5, 4, 4, 4, 4, 5, 3, 4, 3, 4, 4, 4, 4, 3, 5, 4, 3, 5],
      in: [3498, 36],
      out: [3371, 36],
      total: [6869, 72],
    },
    BonitaGolfCourseBlack: {
      distance: [
        418, 425, 502, 306, 402, 190, 332, 287, 171, 344, 202, 521, 365, 329,
        139, 359, 371, 487,
      ],
      hcp: [3, 1, 7, 17, 5, 9, 13, 15, 11, 2, 10, 16, 4, 8, 18, 14, 6, 12],
      par: [4, 4, 5, 4, 4, 3, 4, 4, 3, 4, 3, 5, 4, 4, 3, 4, 4, 5],
      in: [3117, 36],
      out: [3033, 35],
      total: [6150, 71],
    },
    BonitaGolfCourseWhite: {
      distance: [
        403, 408, 482, 292, 369, 172, 322, 280, 166, 314, 136, 495, 357, 297,
        115, 337, 348, 465,
      ],
      hcp: [3, 1, 7, 17, 5, 9, 13, 15, 11, 2, 10, 16, 4, 8, 18, 14, 6, 12],
      par: [4, 4, 5, 4, 4, 3, 4, 4, 3, 4, 3, 5, 4, 4, 3, 4, 4, 5],
      in: [2864, 36],
      out: [2894, 35],
      total: [5758, 71],
    },
    PGATees: {
      distance: [
        387, 448, 338, 179, 579, 471, 186, 396, 546, 382, 481, 201, 436, 561,
        361, 434, 211, 510,
      ],
      hcp: [15, 5, 17, 7, 3, 1, 13, 11, 9, 14, 4, 8, 2, 6, 16, 10, 18, 12],
      par: [4, 4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5],
      in: [3577, 36],
      out: [3530, 36],
      total: [7107, 72],
    },
    BlackTees: {
      distance: [
        328, 390, 327, 173, 557, 446, 178, 380, 525, 382, 425, 172, 405, 525,
        348, 372, 163, 510,
      ],
      hcp: [15, 5, 17, 7, 3, 1, 13, 11, 9, 14, 4, 8, 2, 6, 16, 10, 18, 12],
      par: [4, 4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5],
      in: [3302, 36],
      out: [3304, 36],
      total: [6606, 72],
    },
    BlueTees: {
      distance: [
        302, 363, 310, 154, 530, 414, 160, 365, 513, 360, 400, 153, 380, 495,
        335, 360, 145, 485,
      ],
      hcp: [15, 5, 17, 7, 3, 1, 13, 11, 9, 14, 4, 8, 2, 6, 16, 10, 18, 12],
      par: [4, 4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5],
      in: [3113, 36],
      out: [3111, 36],
      total: [6224, 72],
    },
    WhiteTees: {
      distance: [
        285, 345, 280, 133, 500, 380, 139, 340, 480, 340, 390, 134, 355, 470,
        325, 340, 128, 470,
      ],
      hcp: [15, 5, 17, 7, 3, 1, 13, 11, 9, 14, 4, 8, 2, 6, 16, 10, 18, 12],
      par: [4, 4, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5],
      in: [2952, 36],
      out: [2882, 36],
      total: [5834, 72],
    },
    BlackTijuana: {
      distance: [
        476, 223, 420, 345, 355, 193, 387, 402, 514, 435, 445, 182, 410, 438,
        350, 476, 573, 236,
      ],
      hcp: [15, 3, 1, 17, 9, 11, 7, 5, 13, 2, 8, 14, 4, 6, 12, 18, 16, 10],
      par: [5, 3, 4, 4, 4, 3, 4, 4, 5, 4, 4, 3, 4, 4, 4, 5, 5, 3],
      in: [3333, 36],
      out: [3545, 36],
      total: [6878, 72],
    },
    BlueTijuana: {
      distance: [
        452, 204, 400, 345, 324, 174, 344, 387, 495, 412, 410, 170, 390, 429,
        338, 459, 557, 215,
      ],
      hcp: [15, 3, 1, 17, 9, 11, 7, 5, 13, 2, 8, 14, 4, 6, 12, 18, 16, 10],
      par: [5, 3, 4, 4, 4, 3, 4, 4, 5, 4, 4, 3, 4, 4, 4, 5, 5, 3],
      in: [3143, 36],
      out: [3380, 36],
      total: [6523, 72],
    },
    WhiteTijuana: {
      distance: [
        442, 190, 372, 313, 324, 134, 320, 374, 456, 370, 390, 155, 383, 400,
        323, 426, 524, 202,
      ],
      hcp: [15, 3, 1, 17, 9, 11, 7, 5, 13, 2, 8, 14, 4, 6, 12, 18, 16, 10],
      par: [5, 3, 4, 4, 4, 3, 4, 4, 5, 4, 4, 3, 4, 4, 4, 5, 5, 3],
      in: [2965, 36],
      out: [3173, 36],
      total: [6138, 72],
    },
    BlueOak: {
      distance: [
        397, 347, 351, 174, 430, 159, 487, 354, 433, 538, 384, 412, 374, 368,
        236, 436, 407, 533,
      ],
      hcp: [5, 15, 9, 13, 1, 17, 7, 11, 3, 6, 12, 10, 8, 18, 16, 2, 14, 4],
      par: [4, 4, 4, 3, 4, 3, 5, 4, 4, 5, 4, 4, 4, 4, 3, 4, 4, 5],
      in: [3688, 37],
      out: [3132, 35],
      total: [6820, 72],
    },
    WhiteOak: {
      distance: [
        373, 328, 331, 149, 396, 128, 468, 336, 393, 508, 362, 366, 314, 310,
        173, 389, 349, 513,
      ],
      hcp: [5, 15, 9, 13, 1, 17, 7, 11, 3, 6, 12, 10, 8, 18, 16, 2, 14, 4],
      par: [4, 4, 4, 3, 4, 3, 5, 4, 4, 5, 4, 4, 4, 4, 3, 4, 4, 5],
      in: [3284, 37],
      out: [2902, 35],
      total: [6186, 72],
    },
    RedOak: {
      distance: [
        349, 288, 285, 99, 321, 106, 389, 322, 347, 481, 344, 299, 247, 264,
        131, 309, 294, 484,
      ],
      hcp: [3, 13, 11, 15, 1, 17, 9, 7, 5, 2, 10, 16, 8, 12, 18, 6, 14, 4],
      par: [4, 4, 4, 3, 4, 3, 5, 4, 4, 5, 4, 4, 4, 4, 3, 4, 4, 5],
      in: [2853, 37],
      out: [2506, 35],
      total: [5359, 72],
    },
    BlackSanDiegoCountry: {
      distance: [
        368, 513, 236, 461, 401, 187, 377, 563, 427, 438, 158, 390, 202, 485,
        397, 603, 367, 460,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [3500, 36],
      out: [3533, 36],
      total: [7033, 72],
    },
    BlueSanDiegoCountry: {
      distance: [
        361, 498, 217, 435, 392, 180, 358, 538, 386, 434, 145, 385, 181, 478,
        391, 526, 361, 418,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [3319, 36],
      out: [3365, 36],
      total: [6684, 72],
    },
    SilverSanDiegoCountry: {
      distance: [
        349, 452, 182, 400, 372, 140, 333, 465, 337, 412, 123, 361, 144, 444,
        369, 474, 319, 345,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [2991, 36],
      out: [3030, 36],
      total: [6021, 72],
    },
    RedSanDiegoCountry: {
      distance: [
        349, 452, 182, 320, 318, 140, 333, 465, 337, 301, 123, 309, 144, 444,
        282, 474, 319, 345,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [2741, 36],
      out: [2896, 36],
      total: [5637, 72],
    },
    GreenSanDiegoCountry: {
      distance: [
        349, 452, 92, 320, 318, 140, 250, 465, 337, 301, 123, 309, 144, 444,
        282, 474, 296, 289,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [2662, 36],
      out: [2723, 36],
      total: [5385, 72],
    },
    GoldSanDiegoCountry: {
      distance: [
        301, 349, 92, 320, 318, 113, 250, 419, 337, 301, 118, 309, 114, 347,
        282, 402, 296, 289,
      ],
      hcp: [11, 9, 15, 1, 7, 17, 13, 5, 3, 2, 18, 8, 16, 10, 12, 6, 14, 4],
      par: [4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 5, 4, 4],
      in: [2458, 36],
      out: [2499, 36],
      total: [4957, 72],
    },
    BackRiverwalkGolfClub: {
      distance: [
        388, 293, 304, 526, 178, 354, 190, 378, 542, 398, 178, 511, 440, 393,
        538, 374, 148, 417,
      ],
      hcp: [5, 17, 7, 11, 9, 15, 3, 13, 1, 6, 12, 14, 4, 2, 16, 8, 18, 10],
      par: [4, 4, 4, 5, 3, 4, 3, 4, 5, 4, 3, 5, 4, 4, 5, 4, 3, 4],
      in: [3397, 36],
      out: [3153, 36],
      total: [6550, 72],
    },
    MiddleRiverwalkGolfClub: {
      distance: [
        376, 274, 285, 510, 143, 329, 161, 357, 521, 379, 156, 488, 416, 373,
        515, 350, 132, 391,
      ],
      hcp: [5, 17, 7, 11, 9, 15, 3, 13, 1, 6, 12, 14, 4, 2, 16, 8, 18, 10],
      par: [4, 4, 4, 5, 3, 4, 3, 4, 5, 4, 3, 5, 4, 4, 5, 4, 3, 4],
      in: [3200, 36],
      out: [2956, 36],
      total: [6156, 72],
    },
    BlueBalboaParkGolfCourse: {
      distance: [
        344, 502, 379, 371, 296, 215, 463, 327, 177, 439, 384, 392, 134, 532,
        315, 555, 198, 316,
      ],
      hcp: [15, 11, 5, 1, 13, 3, 9, 17, 7, 4, 12, 6, 16, 8, 18, 2, 14, 10],
      par: [4, 5, 4, 4, 4, 3, 5, 4, 3, 4, 4, 4, 3, 5, 4, 5, 3, 4],
      in: [3265, 36],
      out: [3074, 36],
      total: [6339, 72],
    },
    WhiteBalboaParkGolfCourse: {
      distance: [
        311, 468, 318, 338, 277, 193, 448, 302, 164, 379, 356, 379, 105, 494,
        299, 534, 167, 303,
      ],
      hcp: [15, 5, 9, 1, 13, 3, 7, 17, 11, 6, 10, 4, 18, 12, 14, 2, 16, 8],
      par: [4, 5, 4, 4, 4, 3, 5, 4, 3, 4, 4, 4, 3, 5, 4, 5, 3, 4],
      in: [3016, 36],
      out: [2819, 36],
      total: [5835, 72],
    },
    BlueCarltonOaksCountryClub: {
      distance: [
        394, 163, 518, 438, 303, 391, 198, 376, 528, 433, 355, 169, 574, 427,
        546, 347, 140, 400,
      ],
      hcp: [7, 11, 15, 1, 17, 5, 9, 3, 13, 6, 12, 8, 10, 2, 14, 18, 16, 4],
      par: [4, 3, 5, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4, 5, 4, 3, 4],
      in: [3391, 36],
      out: [3309, 36],
      total: [6700, 72],
    },
    GreenCarltonOaksCountryClub: {
      distance: [
        394, 163, 502, 394, 303, 362, 139, 342, 505, 387, 338, 130, 527, 381,
        492, 311, 127, 364,
      ],
      hcp: [7, 11, 15, 1, 17, 5, 9, 3, 13, 6, 12, 8, 10, 2, 14, 18, 16, 4],
      par: [4, 3, 5, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4, 5, 4, 3, 4],
      in: [3216, 36],
      out: [3104, 36],
      total: [6320, 72],
    },
    BlueBajamarGolfResort: {
      distance: [
        399, 527, 400, 150, 388, 407, 370, 398, 149, 433, 366, 391, 378, 339,
        173, 368, 405, 528,
      ],
      hcp: [11, 1, 3, 15, 9, 5, 13, 7, 17, 14, 18, 2, 8, 10, 16, 4, 6, 12],
      par: [4, 5, 4, 3, 4, 4, 4, 4, 3, 5, 4, 4, 4, 4, 3, 4, 4, 5],
      in: [3381, 37],
      out: [3188, 35],
      total: [6569, 72],
    },
    WhiteBajamarGolfResort: {
      distance: [
        345, 489, 349, 134, 347, 381, 330, 366, 115, 416, 351, 355, 352, 307,
        170, 344, 373, 512,
      ],
      hcp: [11, 1, 3, 15, 9, 5, 13, 7, 17, 14, 18, 2, 8, 10, 16, 4, 6, 12],
      par: [4, 5, 4, 3, 4, 4, 4, 4, 3, 5, 4, 4, 4, 4, 3, 4, 4, 5],
      in: [3180, 37],
      out: [2856, 35],
      total: [6036, 72],
    },
    GreenTorreyPinesGolfCourseSouth: {
      distance: [
        419, 344, 146, 420, 393, 505, 424, 149, 514, 352, 190, 444, 514, 394,
        355, 183, 398, 491,
      ],
      hcp: [5, 15, 13, 3, 11, 9, 1, 17, 7, 16, 14, 2, 6, 8, 12, 18, 4, 10],
      par: [4, 4, 3, 4, 4, 5, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5],
      in: [3321, 36],
      out: [3314, 36],
      total: [6635, 72],
    },
    WhiteTorreyPinesGolfCourseSouth: {
      distance: [
        409, 323, 142, 384, 382, 449, 387, 139, 457, 308, 171, 411, 486, 359,
        339, 151, 375, 473,
      ],
      hcp: [5, 15, 13, 3, 11, 9, 1, 17, 7, 16, 14, 2, 6, 8, 12, 18, 4, 10],
      par: [4, 4, 3, 4, 4, 5, 4, 3, 5, 4, 3, 4, 5, 4, 4, 3, 4, 5],
      in: [3073, 36],
      out: [3072, 36],
      total: [6145, 72],
    },
    GreenTorreyPinesGolfCourseNorth: {
      distance: [
        395, 412, 183, 416, 483, 389, 274, 167, 476, 506, 321, 155, 399, 352,
        165, 345, 486, 422,
      ],
      hcp: [5, 1, 13, 3, 11, 7, 17, 15, 9, 12, 18, 14, 4, 6, 16, 8, 10, 2],
      par: [4, 4, 3, 4, 5, 4, 4, 3, 5, 5, 4, 3, 4, 4, 3, 4, 5, 4],
      in: [3151, 36],
      out: [3195, 36],
      total: [6346, 72],
    },
    GoldTorreyPinesGolfCourseNorth: {
      distance: [
        351, 355, 164, 357, 437, 380, 259, 161, 460, 460, 310, 108, 383, 340,
        145, 336, 472, 373,
      ],
      hcp: [5, 1, 13, 3, 11, 7, 17, 15, 9, 12, 18, 14, 4, 6, 16, 8, 10, 2],
      par: [4, 4, 3, 4, 5, 4, 4, 3, 5, 5, 4, 3, 4, 4, 3, 4, 5, 4],
      in: [2927, 36],
      out: [2924, 36],
      total: [5851, 72],
    },
    BlueIndianWellsCelebrity: {
      distance: [
        364, 372, 375, 491, 413, 205, 424, 320, 421, 411, 348, 248, 334, 507,
        446, 165, 425, 373,
      ],
      hcp: [15, 7, 11, 13, 1, 9, 5, 17, 3, 6, 16, 18, 12, 8, 2, 14, 4, 10],
      par: [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 5, 4, 3, 4, 4],
      in: [3257, 36],
      out: [3385, 36],
      total: [6642, 72],
    },
    GreenMarriottShadowRidge: {
      distance: [
        381, 583, 306, 165, 396, 463, 204, 351, 397, 461, 366, 186, 328, 518,
        428, 506, 157, 425,
      ],
      hcp: [9, 1, 15, 17, 7, 3, 13, 11, 5, 8, 12, 16, 14, 6, 10, 2, 18, 4],
      par: [4, 5, 4, 3, 4, 4, 3, 4, 4, 4, 4, 3, 4, 5, 4, 5, 3, 4],
      in: [3375, 36],
      out: [3246, 35],
      total: [6621, 71],
    },
    GoldRamsHillGolfClub: {
      distance: [
        415, 522, 454, 353, 196, 496, 352, 466, 145, 202, 534, 308, 438, 421,
        470, 195, 301, 558,
      ],
      hcp: [3, 7, 5, 15, 9, 13, 11, 1, 17, 8, 12, 16, 6, 10, 2, 14, 18, 4],
      par: [4, 5, 4, 4, 3, 5, 4, 4, 3, 3, 5, 4, 4, 4, 4, 3, 4, 5],
      in: [3427, 36],
      out: [3399, 36],
      total: [6826, 72],
    },
    BlueSingingHillsWillowGlen: {
      distance: [
        375, 330, 399, 325, 502, 185, 416, 544, 184, 506, 403, 174, 395, 358,
        409, 431, 547, 168,
      ],
      hcp: [7, 13, 3, 11, 9, 15, 5, 1, 17, 12, 8, 16, 14, 10, 6, 2, 4, 18],
      par: [4, 4, 4, 4, 5, 3, 4, 5, 3, 5, 4, 3, 4, 4, 4, 4, 5, 3],
      in: [3391, 36],
      out: [3260, 36],
      total: [6651, 72],
    },
    WhiteSingingHillsWillowGlen: {
      distance: [
        341, 311, 374, 310, 484, 165, 388, 517, 161, 490, 370, 149, 371, 340,
        367, 387, 525, 150,
      ],
      hcp: [7, 13, 3, 11, 9, 15, 5, 1, 17, 12, 8, 16, 14, 10, 6, 2, 4, 18],
      par: [4, 4, 4, 4, 5, 3, 4, 5, 3, 5, 4, 3, 4, 4, 4, 4, 5, 3],
      in: [3149, 36],
      out: [3051, 36],
      total: [6200, 72],
    },
    BlueSteelCanyonGolfClubCanyonRanch: {
      distance: [
        409, 517, 163, 489, 209, 360, 150, 390, 373, 364, 385, 401, 174, 533,
        388, 414, 204, 509,
      ],
      hcp: [4, 2, 6, 1, 9, 7, 8, 3, 5, 9, 5, 4, 8, 1, 3, 6, 7, 2],
      par: [4, 5, 3, 5, 3, 4, 3, 4, 4, 4, 4, 4, 3, 5, 4, 4, 3, 5],
      in: [3372, 36],
      out: [3060, 35],
      total: [6432, 72],
    },
    WhiteSteelCanyonGolfClubCanyonRanch: {
      distance: [
        381, 517, 163, 489, 200, 330, 127, 358, 373, 329, 323, 401, 174, 533,
        371, 414, 204, 509,
      ],
      hcp: [4, 2, 6, 1, 9, 7, 8, 3, 5, 9, 5, 4, 8, 1, 3, 6, 7, 2],
      par: [4, 5, 3, 5, 3, 4, 3, 4, 4, 4, 4, 4, 3, 5, 4, 4, 3, 5],
      in: [3258, 36],
      out: [2938, 35],
      total: [6196, 72],
    },
    BlueSteelCanyonGolfClubRanchVineyard: {
      distance: [
        364, 385, 401, 174, 533, 388, 414, 204, 509, 418, 328, 173, 347, 393,
        519, 168, 351, 387,
      ],
      hcp: [9, 5, 4, 8, 1, 3, 6, 7, 2, 7, 5, 8, 4, 2, 1, 9, 3, 6],
      par: [4, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4, 3, 4, 4, 5, 3, 4, 4],
      in: [3084, 35],
      out: [3372, 36],
      total: [6456, 72],
    },
    WhiteSteelCanyonGolfClubRanchVineyard: {
      distance: [
        329, 323, 401, 174, 533, 371, 414, 204, 509, 396, 276, 173, 347, 393,
        519, 150, 351, 360,
      ],
      hcp: [9, 5, 4, 8, 1, 3, 6, 7, 2, 7, 5, 8, 4, 2, 1, 9, 3, 6],
      par: [4, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4, 3, 4, 4, 5, 3, 4, 4],
      in: [2965, 35],
      out: [3258, 36],
      total: [6223, 72],
    },
    BlueSteelCanyonGolfClubVineyardCanyon: {
      distance: [
        418, 328, 173, 347, 393, 519, 168, 351, 387, 409, 517, 163, 489, 209,
        360, 150, 390, 373,
      ],
      hcp: [7, 5, 8, 4, 2, 1, 9, 3, 6, 4, 2, 6, 1, 9, 7, 8, 3, 5],
      par: [4, 4, 3, 4, 4, 5, 3, 4, 4, 4, 5, 3, 5, 3, 4, 3, 4, 4],
      in: [3060, 35],
      out: [3084, 35],
      total: [6144, 72],
    },
    WhiteSteelCanyonGolfClubVineyardCanyon: {
      distance: [
        396, 276, 173, 347, 393, 519, 150, 351, 360, 381, 517, 163, 489, 200,
        330, 127, 358, 373,
      ],
      hcp: [7, 5, 8, 4, 2, 1, 9, 3, 6, 4, 2, 6, 1, 9, 7, 8, 3, 5],
      par: [4, 4, 3, 4, 4, 5, 3, 4, 4, 4, 5, 3, 5, 3, 4, 3, 4, 4],
      in: [2938, 35],
      out: [2965, 35],
      total: [5903, 72],
    },
    BlackCottonwoodGolfClub: {
      distance: [
        404, 539, 426, 159, 363, 411, 389, 567, 183, 429, 370, 170, 364, 341,
        486, 439, 490, 206,
      ],
      hcp: [13, 15, 3, 11, 7, 5, 9, 1, 17, 6, 8, 14, 12, 16, 10, 2, 18, 4],
      par: [4, 5, 4, 3, 4, 4, 4, 5, 3, 4, 4, 3, 4, 4, 5, 4, 5, 3],
      in: [3295, 36],
      out: [3441, 36],
      total: [6735, 72],
    },
    WhiteCottonwoodGolfClub: {
      distance: [
        354, 513, 399, 143, 357, 401, 379, 552, 169, 392, 364, 150, 351, 335,
        476, 425, 456, 197,
      ],
      hcp: [13, 15, 3, 11, 7, 5, 9, 1, 17, 6, 8, 14, 12, 16, 10, 2, 18, 4],
      par: [4, 5, 4, 3, 4, 4, 4, 5, 3, 4, 4, 3, 4, 4, 5, 4, 5, 3],
      in: [3146, 36],
      out: [3267, 36],
      total: [6413, 72],
    },
    nativeOaksBlack: {
      distance: [
        399, 531, 154, 411, 435, 377, 329, 175, 552, 384, 484, 375, 154, 435,
        350, 205, 410, 547,
      ],
      hcp: [9, 5, 17, 7, 1, 11, 13, 15, 3, 8, 4, 12, 18, 2, 16, 14, 10, 6],
      par: [4, 5, 3, 4, 4, 4, 4, 3, 5, 4, 5, 4, 3, 4, 4, 3, 4, 5],
      in: [3344, 36],
      out: [3363, 36],
      total: [6707, 72],
    },
    nativeOaksBlue: {
      distance: [
        380, 524, 129, 383, 419, 369, 315, 152, 528, 370, 465, 350, 140, 378,
        318, 181, 375, 539,
      ],
      hcp: [9, 5, 17, 7, 1, 11, 13, 15, 3, 8, 4, 12, 18, 2, 16, 14, 10, 6],
      par: [4, 5, 3, 4, 4, 4, 4, 3, 5, 4, 5, 4, 3, 4, 4, 3, 4, 5],
      in: [3116, 36],
      out: [3199, 36],
      total: [6315, 72],
    },
    BlackSanVicenteGolfCourse: {
      distance: [
        540, 167, 354, 502, 420, 357, 390, 200, 393, 390, 535, 167, 378, 367,
        194, 379, 539, 432,
      ],
      hcp: [7, 15, 9, 13, 1, 11, 17, 5, 3, 18, 4, 12, 10, 8, 14, 16, 6, 2],
      par: [5, 3, 4, 5, 4, 4, 4, 3, 4, 4, 5, 3, 4, 4, 3, 4, 5, 4],
      in: [3381, 36],
      out: [3323, 36],
      total: [6704, 72],
    },
    WhiteSanVicenteGolfCourse: {
      distance: [
        521, 157, 328, 483, 407, 341, 375, 190, 382, 356, 508, 153, 368, 350,
        176, 345, 517, 389,
      ],
      hcp: [7, 15, 9, 13, 1, 11, 17, 5, 3, 18, 4, 12, 10, 8, 14, 16, 6, 2],
      par: [5, 3, 4, 5, 4, 4, 4, 3, 4, 4, 5, 3, 4, 4, 3, 4, 5, 4],
      in: [3162, 36],
      out: [3184, 36],
      total: [6346, 72],
    },
    blueLinksAtLakehouse: {
      distance: [
        310, 394, 208, 447, 343, 163, 487, 359, 343, 460, 174, 606, 167, 369,
        466, 412, 210, 480,
      ],
      hcp: [12, 6, 16, 2, 14, 18, 4, 10, 8, 3, 17, 1, 15, 11, 9, 5, 13, 7],
      par: [4, 4, 3, 4, 4, 3, 5, 4, 4, 4, 3, 5, 3, 4, 5, 4, 3, 5],
      in: [3344, 36],
      out: [3054, 35],
      total: [6398, 71],
    },
    whiteLinksAtLakehouse: {
      distance: [
        300, 375, 195, 427, 324, 148, 478, 340, 331, 438, 156, 597, 156, 364,
        463, 403, 186, 465,
      ],
      hcp: [12, 6, 16, 2, 14, 18, 4, 10, 8, 3, 17, 1, 15, 11, 9, 5, 13, 7],
      par: [4, 4, 3, 4, 4, 3, 5, 4, 4, 4, 3, 5, 3, 4, 5, 4, 3, 5],
      in: [3228, 36],
      out: [2918, 35],
      total: [6146, 71],
    },
    maderasGolfClubMaderas: {
      distance: [
        394, 357, 583, 164, 460, 333, 190, 507, 382, 341, 359, 437, 385, 526,
        240, 453, 165, 580,
      ],
      hcp: [17, 9, 7, 15, 1, 11, 13, 3, 5, 16, 18, 10, 8, 2, 6, 4, 14, 12],
      par: [4, 4, 5, 3, 4, 4, 3, 5, 4, 4, 4, 4, 4, 5, 3, 4, 3, 5],
      in: [3486, 36],
      out: [3370, 36],
      total: [6856, 72],
    },
    maderasGolfClubBlue: {
      distance: [
        355, 357, 560, 164, 460, 333, 190, 507, 351, 305, 343, 410, 385, 526,
        240, 439, 165, 580,
      ],
      hcp: [17, 9, 7, 15, 1, 11, 13, 3, 5, 16, 18, 10, 8, 2, 6, 4, 14, 12],
      par: [4, 4, 5, 3, 4, 4, 3, 5, 4, 4, 4, 4, 4, 5, 3, 4, 3, 5],
      in: [3393, 36],
      out: [3277, 36],
      total: [6670, 72],
    },
    LaJollaCountryClubBlue: {
      distance: [
        305, 161, 463, 379, 393, 421, 192, 579, 501, 318, 396, 418, 472, 333,
        518, 184, 554, 369,
      ],
      hcp: [13, 17, 3, 7, 11, 9, 15, 1, 5, 16, 6, 8, 2, 14, 10, 18, 4, 12],
      par: [4, 3, 4, 4, 4, 4, 3, 5, 4, 4, 4, 4, 4, 4, 5, 3, 5, 4],
      in: [3562, 37],
      out: [3394, 35],
      total: [6956, 72],
    },
    BlueDelMarCountryClub: {
      distance: [
        407, 393, 201, 555, 176, 542, 388, 472, 419, 379, 530, 193, 390, 379,
        549, 369, 185, 432,
      ],
      hcp: [11, 13, 17, 1, 15, 5, 9, 7, 3, 10, 8, 16, 4, 6, 12, 14, 18, 2],
      par: [4, 4, 3, 5, 3, 5, 4, 4, 4, 4, 5, 3, 4, 4, 5, 4, 3, 4],
      in: [3406, 36],
      out: [3553, 36],
      total: [6959, 72],
    },
    WhiteDelMarCountryClub: {
      distance: [
        378, 360, 181, 527, 159, 516, 368, 437, 404, 341, 506, 181, 365, 353,
        519, 356, 165, 411,
      ],
      hcp: [11, 13, 17, 1, 15, 5, 9, 7, 3, 10, 8, 16, 4, 6, 12, 14, 18, 2],
      par: [4, 4, 3, 5, 3, 5, 4, 4, 4, 4, 5, 3, 4, 4, 5, 4, 3, 4],
      in: [3197, 36],
      out: [3330, 36],
      total: [6527, 72],
    },
    AceArrowoodGolfCourse: {
      distance: [
        384, 587, 165, 387, 338, 275, 346, 171, 515, 359, 163, 387, 503, 353,
        168, 442, 371, 378,
      ],
      hcp: [6, 4, 10, 2, 12, 18, 16, 8, 14, 15, 11, 3, 17, 13, 9, 1, 5, 7],
      par: [4, 5, 3, 4, 4, 4, 4, 3, 5, 4, 3, 4, 5, 4, 3, 4, 4, 4],
      in: [3124, 35],
      out: [3168, 36],
      total: [6294, 72],
    },
    BlueAndalusiaCountryClub: {
      distance: [
        423, 183, 530, 450, 398, 415, 186, 377, 524, 406, 376, 190, 463, 168,
        531, 459, 415, 581,
      ],
      hcp: [5, 17, 9, 1, 11, 3, 13, 15, 7, 8, 18, 10, 2, 16, 14, 12, 4, 6],
      par: [4, 3, 5, 4, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3, 5, 4, 4, 5],
      in: [3589, 36],
      out: [3486, 36],
      total: [7075, 72],
    },
    MissionTrailsGolfCourseBack: {
      distance: [
        354, 326, 155, 291, 340, 467, 144, 362, 167, 195, 354, 456, 365, 572,
        344, 389, 215, 264,
      ],
      hcp: [2, 12, 16, 10, 4, 8, 18, 6, 14, 11, 3, 9, 5, 1, 13, 15, 7, 17],
      par: [5, 4, 3, 4, 4, 5, 3, 4, 3, 3, 4, 5, 4, 5, 4, 4, 3, 4],
      in: [3154, 36],
      out: [2786, 35],
      total: [5940, 71],
    },
    MissionTrailsGolfCourseMiddle: {
      distance: [
        525, 314, 145, 257, 288, 444, 132, 331, 155, 186, 338, 419, 356, 557,
        337, 340, 162, 229,
      ],
      hcp: [2, 12, 18, 12, 4, 10, 16, 6, 14, 7, 3, 9, 5, 1, 15, 13, 11, 17],
      par: [5, 4, 3, 4, 4, 5, 3, 4, 3, 3, 4, 5, 4, 5, 4, 4, 3, 4],
      in: [2924, 36],
      out: [2591, 35],
      total: [5515, 71],
    },
    BlueTheVineyard: {
      distance: [
        396, 346, 121, 387, 377, 149, 276, 398, 488, 371, 435, 152, 454, 386,
        531, 432, 154, 394,
      ],
      hcp: [2, 6, 16, 10, 12, 14, 18, 4, 8, 7, 3, 15, 5, 11, 13, 1, 17, 9],
      par: [4, 4, 3, 4, 4, 3, 4, 4, 5, 4, 4, 3, 4, 4, 5, 4, 3, 4],
      in: [3309, 35],
      out: [2938, 35],
      total: [6247, 70],
    },
    MtWoodsonBlue: {
      distance: [
        334, 304, 182, 491, 405, 162, 312, 322, 191, 303, 135, 401, 515, 498,
        317, 150, 335, 407,
      ],
      hcp: [18, 8, 6, 4, 2, 16, 14, 12, 10, 11, 17, 5, 1, 9, 13, 15, 7, 3],
      par: [4, 4, 3, 5, 4, 3, 4, 4, 3, 4, 3, 4, 5, 5, 4, 3, 4, 4],
      in: [3061, 36],
      out: [2703, 34],
      total: [5764, 70],
    },
    MtWoodsonWhite: {
      distance: [
        307, 297, 160, 476, 390, 136, 277, 294, 174, 283, 115, 388, 500, 488,
        284, 130, 320, 380,
      ],
      hcp: [18, 8, 6, 4, 2, 16, 14, 12, 10, 11, 17, 5, 1, 9, 13, 15, 7, 3],
      par: [4, 4, 3, 5, 4, 3, 4, 4, 3, 4, 3, 4, 5, 5, 4, 3, 4, 4],
      in: [2888, 36],
      out: [2511, 34],
      total: [5399, 70],
    },
    BlueCoronadoMunicipal: {
      distance: [
        371, 500, 405, 536, 162, 396, 389, 405, 174, 408, 142, 300, 545, 394,
        175, 370, 427, 497,
      ],
      hcp: [5, 15, 9, 1, 17, 7, 11, 3, 13, 6, 18, 16, 2, 8, 12, 10, 4, 14],
      par: [4, 5, 4, 5, 3, 4, 4, 4, 3, 4, 3, 4, 5, 4, 3, 4, 4, 5],
      in: [3258, 36],
      out: [3338, 36],
      total: [6596, 72],
    },
    BlueFossilTrace: {
      distance: [
        544, 297, 135, 426, 95, 372, 338, 372, 570, 305, 154, 545, 381, 205,
        536, 141, 320, 505,
      ],
      hcp: [3, 13, 15, 5, 17, 9, 11, 7, 1, 10, 16, 4, 8, 14, 2, 18, 12, 6],
      par: [5, 4, 3, 4, 3, 4, 4, 4, 5, 4, 3, 5, 4, 3, 5, 3, 4, 5],
      out: [3149, 36],
      in: [3092, 36],
      total: [6241, 72],
    },
    DiamanteDunesCourseTee1: {
      distance: [
        562, 252, 394, 376, 177, 488, 292, 400, 511, 172, 507, 211, 516, 380,
        587, 432, 175, 590,
      ],
      hcp: [8, 16, 6, 12, 18, 4, 14, 10, 2, 17, 3, 13, 7, 11, 1, 8, 15, 5],
      par: [5, 3, 4, 4, 3, 5, 3, 4, 4, 3, 4, 3, 5, 4, 5, 4, 3, 5],
      out: [3452, 35],
      in: [3570, 36],
      total: [7022, 71],
    },
    DiamanteDunesCourseTee2: {
      distance: [
        554, 229, 365, 358, 154, 475, 247, 374, 484, 158, 453, 180, 499, 358,
        568, 390, 154, 536,
      ],
      hcp: [8, 16, 6, 12, 18, 4, 14, 10, 2, 17, 3, 13, 7, 11, 1, 8, 15, 5],
      par: [5, 3, 4, 4, 3, 5, 3, 4, 4, 3, 4, 3, 5, 4, 5, 4, 3, 5],
      out: [3240, 35],
      in: [3296, 36],
      total: [6536, 71],
    },
    DiamanteDunesCourseTee3: {
      distance: [
        526, 201, 341, 323, 143, 468, 223, 355, 440, 145, 428, 165, 482, 327,
        544, 359, 130, 499,
      ],
      hcp: [8, 16, 6, 12, 18, 4, 14, 10, 2, 17, 3, 13, 7, 11, 1, 8, 15, 5],
      par: [5, 3, 4, 4, 3, 5, 3, 4, 4, 3, 4, 3, 5, 4, 5, 4, 3, 5],
      out: [3020, 35],
      in: [3079, 36],
      total: [6099, 71],
    },
    PalaMesaBlue: {
      distance: [
        391, 461, 378, 166, 290, 372, 159, 495, 378, 464, 292, 473, 376, 151,
        401, 150, 334, 407,
      ],
      hcp: [3, 13, 1, 17, 15, 5, 11, 9, 7, 10, 14, 16, 6, 18, 2, 12, 8, 4],
      par: [4, 5, 4, 3, 4, 4, 3, 5, 4, 5, 4, 5, 4, 3, 4, 3, 4, 4],
      out: [3090, 36],
      in: [3048, 36],
      total: [6138, 72],
    },
    BackChulaVistaGolfCourse: {
      distance: [
        339, 491, 347, 141, 505, 421, 522, 408, 172, 367, 411, 513, 324, 357,
        157, 368, 187, 490,
      ],
      hcp: [7, 5, 11, 17, 13, 1, 9, 3, 15, 10, 2, 12, 16, 4, 18, 6, 14, 8],
      par: [4, 5, 4, 3, 5, 4, 5, 4, 3, 4, 4, 5, 4, 4, 3, 4, 3, 5],
      out: [3346, 37],
      in: [3174, 36],
      total: [6520, 73],
    },
    BlueRanchoBernardoInn: {
      distance: [
        333, 163, 481, 177, 366, 366, 444, 477, 290, 
        389, 150, 479, 124, 419, 362, 384, 341, 527
      ],
      hcp: [
        15, 13, 7, 11, 3, 5, 1, 9, 17, 
        8, 16, 10, 18, 2, 4, 14, 12, 6
      ],
      par: [
        4, 3, 5, 3, 4, 4, 4, 5, 4, 
        4, 3, 5, 3, 4, 4, 4, 4, 5
      ],
      in: [3175, 36],
      out: [3097, 36],
      total: [6272, 72]
    },
    BlueVidantaGregNorman: {
      distance: [
        355, 433, 400, 450, 193, 588, 275, 452, 153,
        355, 170, 593, 150, 546, 439, 524, 203, 514
      ],
      hcp: [9, 5, 13, 15, 7, 3, 17, 1, 11, 2, 16, 6, 18, 10, 8, 12, 4, 14],
      par: [4, 4, 4, 5, 3, 5, 4, 4, 3, 4, 3, 5, 3, 5, 4, 5, 3, 5],
      out: [3299, 36],
      in: [3494, 37],
      total: [6793, 73]
    },
    BlueElTigreGolfClub: {
      distance: [
        400, 158, 401, 517, 430, 125, 365, 368, 526,
        476, 386, 184, 378, 475, 179, 385, 178, 543
      ],
      hcp: [3, 15, 7, 13, 1, 17, 11, 9, 5, 18, 6, 12, 2, 16, 14, 4, 10, 8],
      par: [4, 3, 4, 5, 4, 3, 4, 4, 5, 5, 4, 3, 4, 5, 3, 4, 3, 5],
      out: [3290, 36],
      in: [3334, 36],
      total: [6624, 72]
    },
    BlueDanzanteBay: {
      distance: [
        308, 487, 159, 337, 498, 329, 390, 396, 158,
        457, 366, 475, 134, 367, 321, 299, 149, 443
      ],
      hcp: [17, 7, 5, 15, 3, 11, 9, 1, 13, 12, 2, 6, 16, 4, 14, 18, 8, 10],
      par: [4, 5, 3, 4, 5, 4, 4, 4, 3, 5, 4, 5, 3, 4, 4, 4, 3, 4],
      out: [3062, 36],
      in: [3079, 36],
      total: [6141, 72]
    },
     BlueRedhawkGolfCourse: {
      distance: [
        486, 366, 325, 126, 408, 363, 506, 137, 370,
        417, 526, 142, 411, 323, 340, 409, 168, 464
      ],
      hcp: [
        5, 3, 7, 15, 1, 9, 11, 13, 17,
        6, 10, 14, 2, 18, 16, 8, 12, 4
      ],
      par: [
        5, 4, 4, 3, 4, 4, 5, 3, 4,
        4, 5, 3, 4, 4, 4, 4, 3, 5
      ],
      in: [3200, 36],
      out: [3087, 36],
      total: [6287, 72]
    },
    BlueTheGolfClubOfCalifornia: {
      distance: [
        363, 507, 367, 369, 138, 563, 171, 423, 419,
        509, 366, 315, 404, 483, 348, 164, 408, 183
      ],
      hcp: [
        13, 5, 11, 9, 17, 1, 15, 7, 3,
        10, 14, 6, 2, 8, 18, 16, 4, 12
      ],
      par: [
        4, 5, 4, 4, 3, 5, 3, 4, 4,
        5, 4, 4, 4, 5, 4, 3, 4, 3
      ],
      in: [3180, 36],
      out: [3320, 36],
      total: [6500, 72]
    }
  };
  const course = details[id];
  return course;
};

export const getFullCourses = () => {
  const courses = getCourses().courses as GolfCourse[];
  const fullCourses = courses.map((course) => {
    const newTeboxes = course.teeBoxes.map((teebox) => {
      const id = teebox.id;
      const teeboxDetails = getCourseDetail(id);
      const fullTeebox = { ...teebox, detail: teeboxDetails } as TeeBox;
      return fullTeebox;
    });
    const fullCourse = { ...course, teeBoxes: newTeboxes } as GolfCourse;
    return fullCourse;
  });

  return fullCourses;
};
