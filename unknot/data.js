// All the words in the app live here: spots, tools, steps, videos and quiz.
// Change the text here and the screens update.

const SPOTS = {
  top: {
    name: "Top of the shoulder",
    x: 264,
    y: 150,
    muscle: "Upper trapezius",
    find: "The thick ridge between the base of your neck and the point of your shoulder. Feel about halfway along.",
  },
  between: {
    name: "Between blade and spine",
    x: 223,
    y: 214,
    muscle: "Rhomboids and middle trapezius",
    find: "The strip of muscle between the inner edge of your shoulder blade and your spine. Stay about two finger-widths out from the spine.",
  },
  under: {
    name: "Just under the blade",
    x: 256,
    y: 294,
    muscle: "Lower trapezius and the top of the lats",
    find: "Trace the inner edge of the blade down to its bottom tip, then move just below it. You have ribs right underneath here, so go lighter.",
  },
};
const TOOLS = {
  ball: ["Textured ball", "against a wall"],
  hand: ["Your hand", "nothing else needed"],
  gun: ["Massage gun", "soft round head, lowest speed"],
  house: ["Around the house", "sock and ball, or umbrella"],
};
const T = {
  top: {
    ball: {
      set: [
        "Stand with your back to a wall, feet a step away from it.",
        "Put the ball on the meaty ridge between neck and shoulder, slightly to the back.",
        "Bend your knees a little until the ball is trapped, then lean back into it.",
      ],
      move: "Shift slowly side to side, a few centimetres each way.",
      tip: "Turn the ball to its smoothest side for holding still. Save the bumpy side for rolling.",
    },
    hand: {
      set: [
        "Reach the opposite hand across your chest and over the shoulder.",
        "Hook your fingers behind the ridge and rest your palm in front.",
        "Let the sore arm hang heavy, then squeeze and lift the muscle gently.",
      ],
      move: "Keep the squeeze and slowly tip your ear away from that shoulder, then back.",
      tip: "Squeeze from the whole hand. If your thumb is doing the work it will tire first.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Hold the gun in the opposite hand and rest the head on the ridge.",
        "Stay on the shoulder half of the ridge, well away from your neck.",
      ],
      move: "Glide slowly from the middle of the ridge out towards the shoulder.",
      tip: "Let the gun rest on the muscle. Its own weight is enough pressure.",
    },
    house: {
      set: [
        "Take an umbrella with a curved handle and check the end is smooth.",
        "Hook it over your shoulder so the end sits on the ridge.",
        "Pull down gently in front with both hands.",
      ],
      move: "Ease off, move the hook one centimetre, and pull down gently again.",
      tip: "A hook multiplies your force, so begin with much less than you think you need.",
    },
  },
  between: {
    ball: {
      set: [
        "Stand with your back to a wall, feet a step away from it.",
        "Place the ball between your spine and shoulder blade, never on the spine itself.",
        "Hug yourself with the arm on the sore side. That slides the blade out of the way.",
      ],
      move: "Bend and straighten your knees slowly so the ball rolls up and down the strip.",
      tip: "Step closer to the wall for less pressure, further away for more.",
    },
    hand: {
      set: [
        "Reach the opposite hand over the sore shoulder and down your back.",
        "Use your other hand to push that elbow up a little for extra reach.",
        "Press with the pads of two fingers beside the top of the blade.",
      ],
      move: "Make small slow circles with your fingertips.",
      tip: "Hands only reach the top of this area. If the knot is lower, switch to the ball.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Reach the gun over the opposite shoulder, or ask someone to hold it.",
        "Rest it on the muscle strip, clear of both the spine and the blade.",
      ],
      move: "Glide slowly up and down the strip. Lift off if it rattles on bone.",
      tip: "If you have to strain to reach, use the ball. Straining tightens the muscle you want to relax.",
    },
    house: {
      set: [
        "Drop a tennis ball into a long sock.",
        "Hang it over your shoulder and hold the end in front of you.",
        "Lean back on a wall with the ball between your spine and shoulder blade.",
      ],
      move: "Bend and straighten your knees slowly while the sock keeps the ball in line.",
      tip: "Pull the sock up or down to change height, so there is no chasing a dropped ball.",
    },
  },
  under: {
    ball: {
      set: [
        "Stand with your back to a wall, feet a step away from it.",
        "Place the ball just below the bottom tip of the blade.",
        "Turn slightly towards the sore side, then lean in lightly.",
      ],
      move: "Roll a few centimetres up and down with your knees.",
      tip: "Go lighter than you do elsewhere. There is less muscle over the ribs here.",
    },
    hand: {
      set: [
        "Reach the opposite hand across your chest and under the armpit.",
        "Wrap your fingers around to the outer edge of the blade.",
        "Press the pads of your fingers in and let the shoulder drop.",
      ],
      move: "Slowly raise the sore arm forward, then lower it, while you keep contact.",
      tip: "This reaches the outer side. Use the ball for a knot nearer the spine.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Bring the gun across your chest and under the opposite armpit.",
        "Touch it very lightly to the muscle below the blade.",
      ],
      move: "Glide slowly down and out from the tip of the blade. Lift off if you feel a rib.",
      tip: "Never push here. If all you can feel is rib, use your fingers instead.",
    },
    house: {
      set: [
        "Drop a tennis ball into a long sock.",
        "Hang it over your shoulder and let it down to just below the blade.",
        "Lean back on a wall lightly, turned slightly to the sore side.",
      ],
      move: "Roll a few centimetres up and down with your knees.",
      tip: "A rolled-up towel is a softer swap if the ball feels too sharp.",
    },
  },
};

// Videos open on YouTube. Key is "spot-tool"; anything missing falls back to a search.
const VIDEOS = {
  "top-ball": ["Upper trapezius self massage with ball", "S-1PQmk7pE8"],
  "top-hand": [
    "Upper trap knots with self-massage, with precautions",
    "Ogqlebx-zDA",
  ],
  "top-gun": [
    "Upper traps and rhomboids with a percussive massager",
    "VYsHK7rR8rI",
  ],
  "between-ball": [
    "Mid back (rhomboid) self release with a lacrosse ball",
    "thr8mk6lkqE",
  ],
  "between-gun": [
    "Upper traps and rhomboids with a percussive massager",
    "VYsHK7rR8rI",
  ],
  "between-house": ["Rhomboid release with a tennis ball", "WkqkTJKicOw"],
};
const QUIZ = [
  [
    "A tender lump like a pea inside a tight cord. Pressing it gives a dull ache you recognise.",
    "press",
    "That’s the classic knot. Hold it at about five out of ten.",
  ],
  [
    "Something hard with a clear edge that doesn’t give at all.",
    "move",
    "That’s bone, probably the edge of your blade. Move onto softer muscle.",
  ],
  [
    "A zing that shoots down your arm into your fingers.",
    "stop",
    "That’s a nerve sign. Come off it straight away.",
  ],
  [
    "An ache that spreads up towards your neck or head while you press, then fades when you let go.",
    "press",
    "Knots often ache somewhere else. If it stays dull and fades on release, carry on gently.",
  ],
  [
    "You notice a steady pulse under your fingers.",
    "move",
    "You’re over an artery. Move off it.",
  ],
  [
    "You’re holding your breath and tensing up against the ball.",
    "ease",
    "That’s too much pressure. Ease off until you can breathe normally.",
  ],
];
