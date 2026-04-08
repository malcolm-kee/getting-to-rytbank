export type Step = {
  image: string;
  alt: string;
  description: string;
};

export type Route = {
  id: string;
  letter: string;
  label: string;
  tagline: string;
  steps: Step[];
  note?: string;
};

export const routes: Route[] = [
  {
    id: "car",
    letter: "A",
    label: "By Car / Motorbike",
    tagline: "Drive in via Menara Southpoint — parking P1–P4",
    steps: [
      {
        image: "/images/slide03-step01.jpeg",
        alt: "Parking signboard showing available spaces",
        description:
          "Locate the parking signboard with numbers of parking left. Turn right for Southpoint parking. Turn left for Mid Valley Mall parking.",
      },
      {
        image: "/images/slide04-step02.jpeg",
        alt: "Large S2 signboard at the parking entrance",
        description:
          "Locate the huge S2 signboard. Turn right to enter the parking area (P1 – P4).",
      },
      {
        image: "/images/slide04-step03.jpeg",
        alt: "Lift lobby to the ground floor",
        description:
          "Take the lift to the ground floor. Exit the lift and walk past Wolf & Turtle Coffee shop. Register at the lobby reception to get your visitor pass — the guard will guide you to the lift to Level 37.",
      },
    ],
    note: "Motorcycle riders: park at Mid Valley Mall or Gardens Mall.",
  },
  {
    id: "lrt-before-10",
    letter: "B",
    label: "LRT / KTM Abdullah Hukum — Before 10:00am",
    tagline: "Via The Gardens Mall + South IGB Tower",
    steps: [
      {
        image: "/images/slide05-step01.jpeg",
        alt: "Escalator at Abdullah Hukum station",
        description:
          "After exiting the ticketing counter, follow the escalator up to the first floor.",
      },
      {
        image: "/images/slide05-step02.jpeg",
        alt: "Walkway towards the link bridge",
        description: "Walk straight to the link bridge.",
      },
      {
        image: "/images/slide05-step03.jpeg",
        alt: "Link bridge to The Gardens Mall",
        description:
          "Walk across the bridge until you reach the entrance of The Gardens Mall.",
      },
      {
        image: "/images/slide05-step04.jpeg",
        alt: "Escalator inside The Gardens Mall",
        description:
          "At the entrance of The Gardens Mall, turn left and take the escalator down to the first floor.",
      },
      {
        image: "/images/slide05-step05.jpeg",
        alt: "Corridor on the first floor",
        description:
          "On the first floor, turn left and continue straight until you see the exit door.",
      },
      {
        image: "/images/slide05-step06.jpeg",
        alt: "View of South IGB Tower",
        description: "Walk straight until you see South IGB Tower.",
      },
      {
        image: "/images/slide06-step07.jpeg",
        alt: "Escalator inside South IGB Tower",
        description:
          "At South IGB Tower, turn left and walk straight ahead until you see the escalator inside the building.",
      },
      {
        image: "/images/slide06-step08.jpeg",
        alt: "Escalator up to Menara Southpoint",
        description:
          "Take the escalator up until you see the entrance to Menara Southpoint.",
      },
      {
        image: "/images/slide06-step09.jpeg",
        alt: "Entrance to Menara Southpoint",
        description: "Entrance to Menara Southpoint.",
      },
      {
        image: "/images/slide06-step10.jpeg",
        alt: "Escalator down after crossing the bridge",
        description:
          "Once across the bridge, turn right immediately until you see the escalator down.",
      },
      {
        image: "/images/slide06-step11.jpeg",
        alt: "Menara Southpoint lobby",
        description: "You have arrived at Menara Southpoint lobby.",
      },
      {
        image: "/images/slide06-step12.jpeg",
        alt: "Reception desk at Menara Southpoint",
        description:
          "Register at the lobby reception to get your visitor pass. The guard will guide you to the lift to Level 37.",
      },
    ],
  },
  {
    id: "lrt-after-10",
    letter: "C",
    label: "LRT / KTM Abdullah Hukum — After 10:00am",
    tagline: "Via The Gardens Mall + Isetan link bridge",
    steps: [
      {
        image: "/images/slide07-step01.jpeg",
        alt: "Escalator at Abdullah Hukum station",
        description:
          "After exiting the ticketing counter, follow the escalator up to the first floor.",
      },
      {
        image: "/images/slide07-step02.jpeg",
        alt: "Walkway towards the link bridge",
        description: "Walk straight to the link bridge.",
      },
      {
        image: "/images/slide07-step03.jpeg",
        alt: "Link bridge to The Gardens Mall",
        description:
          "Walk across the bridge until you reach the entrance of The Gardens Mall.",
      },
      {
        image: "/images/slide07-step04.jpeg",
        alt: "Signage towards Isetan",
        description:
          "Turn right after exiting the link bridge, towards Isetan.",
      },
      {
        image: "/images/slide07-step05.jpeg",
        alt: "Entrance of Isetan in The Gardens Mall",
        description:
          "Walk straight and turn right after you see the Isetan entrance.",
      },
      {
        image: "/images/slide07-step06.jpeg",
        alt: "Isetan men's store with link bridge signage",
        description:
          "Walk into Isetan, go straight until the men's store, and follow the signage for 'Link Bridge'.",
      },
      {
        image: "/images/slide08-step07.jpeg",
        alt: "Exit to link bridge near men's sock rack",
        description:
          "You will see the exit to the link bridge next to the men's sock rack.",
      },
      {
        image: "/images/slide08-step08.jpeg",
        alt: "Link bridge to Menara Southpoint",
        description:
          "Walk through the link bridge until you see the entrance to Menara Southpoint.",
      },
      {
        image: "/images/slide08-step09.jpeg",
        alt: "Entrance to Menara Southpoint",
        description: "Entrance to Menara Southpoint.",
      },
      {
        image: "/images/slide08-step10.jpeg",
        alt: "Escalator down after crossing the bridge",
        description:
          "Once across the bridge, turn right immediately until you see the escalator down.",
      },
      {
        image: "/images/slide08-step11.jpeg",
        alt: "Menara Southpoint lobby",
        description: "You have arrived at Menara Southpoint lobby.",
      },
      {
        image: "/images/slide08-step12.jpeg",
        alt: "Reception desk at Menara Southpoint",
        description:
          "Register at the lobby reception to get your visitor pass. The guard will guide you to the lift to Level 37.",
      },
    ],
  },
  {
    id: "ktm-mid-valley",
    letter: "D",
    label: "KTM Mid Valley Station",
    tagline: "Through Mid Valley Mall — South Court",
    steps: [
      {
        image: "/images/slide09-step01.jpeg",
        alt: "Escalator up from KTM Mid Valley",
        description:
          "After exiting the ticketing counter, look for the escalator that takes you up and across the link bridge to Mid Valley Mall.",
      },
      {
        image: "/images/slide09-step02.jpeg",
        alt: "Entrance into Mid Valley Mall",
        description:
          "After the link bridge exit, walk straight and turn left into the mall.",
      },
      {
        image: "/images/slide09-step03.jpeg",
        alt: "South Court with Menara Southpoint signage",
        description:
          "Walk straight until you reach the end of South Court, and follow the 'Menara Southpoint' signage — turn right.",
      },
      {
        image: "/images/slide09-step04.jpeg",
        alt: "Entrance door of Menara Southpoint",
        description:
          "Exit the mall and walk straight until you see the entrance door of Menara Southpoint on your left.",
      },
      {
        image: "/images/slide09-step05.jpeg",
        alt: "Escalator down after crossing the bridge",
        description:
          "Once you have crossed the bridge, turn left and take the escalator down.",
      },
      {
        image: "/images/slide09-step06.jpeg",
        alt: "Reception desk at Menara Southpoint",
        description:
          "Register at the lobby reception to get your visitor pass. The guard will guide you to the lift to Level 37.",
      },
    ],
  },
];

export const parkingRates = {
  standard: [
    { label: "First 3 hours", weekday: "RM 2.00", weekend: "RM 3.00" },
    { label: "3rd – 4th hour", weekday: "RM 1.00", weekend: "—" },
    { label: "Subsequent hour", weekday: "RM 2.50", weekend: "RM 1.00" },
  ],
  premier: [
    { label: "First 1 hour", weekday: "RM 4.00", weekend: "RM 4.00" },
    { label: "Subsequent hour", weekday: "RM 2.50", weekend: "RM 2.50" },
  ],
};
