// All the words in the app live here: spots, tools, steps, videos and quiz.
// Change the text here and the screens update.

// face: which side of the body it shows on. x, y: where the dot sits on the drawing (right half).
// path: the line a tool glides along. best: tools in the order to recommend them.
// end: how each session finishes. care: a warning just for this spot.
const SPOTS = {
  skull: {
    face: "back",
    x: 218,
    y: 106,
    path: "M214 104L232 112",
    name: "Base of the skull",
    muscle: "Suboccipitals",
    best: ["hand", "house"],
    end: "Turn your head slowly from side to side.",
    find: "The two small hollows just under the back of your skull, either side of your neck.",
    care: "Stay at the back. Never press the front or sides of your neck. Stop if you feel dizzy or sick, or your vision changes.",
  },
  top: {
    face: "back",
    x: 264,
    y: 150,
    path: "M258 146L298 160",
    name: "Top of the shoulder",
    muscle: "Upper trapezius",
    best: ["hand", "ball", "gun", "house"],
    end: "Roll your shoulders slowly backwards.",
    find: "The thick ridge between the base of your neck and the point of your shoulder. Feel about halfway along.",
  },
  between: {
    face: "back",
    x: 223,
    y: 214,
    path: "M223 180L223 250",
    name: "Between blade and spine",
    muscle: "Rhomboids and middle trapezius",
    best: ["ball", "house", "gun", "hand"],
    end: "Roll your shoulders slowly backwards.",
    find: "The strip of muscle between the inner edge of your shoulder blade and your spine. Stay about two finger-widths out from the spine.",
    care: "The NHS suggests seeing a GP about back pain that comes from between your shoulders, rather than only treating it yourself.",
  },
  under: {
    face: "back",
    x: 256,
    y: 294,
    path: "M254 290L268 324",
    name: "Just under the blade",
    muscle: "Lower trapezius and the top of the lats",
    best: ["ball", "house", "hand", "gun"],
    end: "Roll your shoulders slowly backwards.",
    find: "Trace the inner edge of the blade down to its bottom tip, then move just below it. You have ribs right underneath here, so go lighter.",
  },
  low: {
    face: "back",
    x: 226,
    y: 368,
    path: "M226 346L226 392",
    name: "Lower back",
    muscle: "Lower back muscles, beside the spine",
    best: ["ball", "house", "hand", "gun"],
    end: "Rock your hips slowly from side to side.",
    find: "The two long ropes of muscle either side of your spine, between your lowest rib and the top of your hip bone.",
    care: "Go to A&E or call 999 if back pain comes with numbness around your genitals or bottom, weakness or tingling in both legs, or a change in how you pee or poo.",
  },
  glute: {
    face: "back",
    x: 256,
    y: 456,
    path: "M238 440L278 466",
    name: "Buttock",
    muscle: "Glutes and piriformis",
    best: ["ball", "house", "gun", "hand"],
    end: "Take a few slow steps on the spot.",
    find: "The middle and upper outer part of your buttock. Tender spots often sit halfway between your tailbone and the outside of your hip.",
    care: "Move off if you feel tingling or a zing down your leg. The sciatic nerve runs through here.",
  },
  hamstring: {
    face: "back",
    x: 252,
    y: 574,
    path: "M254 536L250 616",
    name: "Back of the thigh",
    muscle: "Hamstrings",
    best: ["ball", "gun", "house", "hand"],
    end: "Bend and straighten your knee slowly.",
    find: "The thick muscle down the back of your thigh. Work between the crease of your buttock and a hand’s width above the knee.",
    care: "Keep off the back of your knee. Leave it alone if one leg is swollen, warm or throbbing: that can be a blood clot, so call 111.",
  },
  calf: {
    face: "back",
    x: 256,
    y: 716,
    path: "M256 686L254 772",
    name: "Calf",
    muscle: "Gastrocnemius and soleus",
    best: ["hand", "house", "ball", "gun"],
    end: "Circle your ankle slowly both ways.",
    find: "The bulk of muscle on the back of your lower leg, from just below the knee to where it narrows.",
    care: "Don’t massage a calf that’s swollen, warm, throbbing or a different colour from the other one. That can be a blood clot. Call 111, or 999 if you’re also short of breath or have chest pain.",
  },
  foot: {
    face: "back",
    x: 256,
    y: 884,
    path: "M250 884L266 884",
    name: "Sole of the foot",
    muscle: "Arch and heel",
    best: ["ball", "house", "hand"],
    end: "Spread and curl your toes a few times.",
    find: "The soft arch between the ball of your foot and your heel. Feel for a tight band along the inside.",
    care: "If you have diabetes or can’t feel your feet well, check with your GP or podiatrist first.",
  },
  chest: {
    face: "front",
    x: 256,
    y: 196,
    path: "M238 192L282 184",
    name: "Chest",
    muscle: "Pectorals",
    best: ["ball", "hand"],
    end: "Open your arms wide and breathe in slowly.",
    find: "The muscle below your collarbone, between your breastbone and the front of your shoulder. Keep to the outer half, off any breast tissue.",
    care: "Chest pain you can’t explain is not a knot. Call 999 if it feels tight, heavy or spreads, or comes with sweating, sickness or breathlessness.",
  },
  forearm: {
    face: "front",
    x: 340,
    y: 386,
    path: "M334 356L348 424",
    name: "Forearm",
    muscle: "Wrist and finger muscles",
    best: ["hand", "ball", "house", "gun"],
    end: "Circle your wrist slowly both ways.",
    find: "The fleshy part just below your elbow. Wiggle your fingers and you’ll feel it move.",
    care: "Keep off the crease of your elbow, where there’s a pulse. Stop if your fingers tingle.",
  },
  palm: {
    face: "front",
    x: 354,
    y: 494,
    path: "M348 480L360 506",
    name: "Palm and thumb",
    muscle: "Base of the thumb",
    best: ["hand", "ball"],
    end: "Open your hand wide, then make a loose fist.",
    find: "The fleshy pad at the base of your thumb. It gets tight from phones, typing and gripping a wheel.",
    care: "Keep off the middle of your wrist. See a GP about regular numbness or tingling in your fingers.",
  },
  hip: {
    face: "front",
    x: 282,
    y: 428,
    path: "M278 416L288 446",
    name: "Front of the hip",
    muscle: "Tensor fasciae latae",
    best: ["ball", "hand", "gun"],
    end: "March slowly on the spot.",
    find: "Find the bony point at the front of your hip, then move a little down and outwards onto the muscle.",
    care: "Stay on the outer side. Keep out of the crease of your groin, where there’s a large pulse.",
  },
  quad: {
    face: "front",
    x: 254,
    y: 570,
    path: "M260 536L254 600",
    name: "Front of the thigh",
    muscle: "Quadriceps",
    best: ["house", "gun", "hand", "ball"],
    end: "Bend and straighten your knee slowly.",
    find: "The big muscle on the front of your thigh. Work from a hand’s width below the hip to a hand’s width above the knee.",
    care: "Keep off your kneecap and the inside of your thigh. Leave it alone if one leg is swollen, warm or throbbing, and call 111.",
  },
  shin: {
    face: "front",
    x: 268,
    y: 722,
    path: "M270 694L264 780",
    name: "Outer shin",
    muscle: "Tibialis anterior",
    best: ["hand", "house", "ball"],
    end: "Lift and lower your toes slowly.",
    find: "Find your shin bone, then move a finger’s width to the outside. Lift your toes and the muscle pops up.",
    care: "Keep off the bone itself. Pain right on the bone that gets worse when you run needs a rest and a check, not massage.",
  },
};
const TOOLS = {
  ball: ["Textured ball", "on a wall, chair or floor"],
  hand: ["Your hands", "nothing else needed"],
  gun: ["Massage gun", "soft round head, lowest speed"],
  house: ["Around the house", "rolling pin, bottle, or ball in a sock"],
};
// The steps. Not every tool suits every spot, so some are missing on purpose.
const T = {
  skull: {
    hand: {
      set: [
        "Lie down or sit with your head supported.",
        "Cup the back of your head and rest your fingertips in the hollow on the sore side.",
        "Let your head get heavy and press gently in and slightly up.",
      ],
      move: "Nod very slightly, as if saying a tiny yes.",
      tip: "The weight of your head is plenty. You shouldn’t need to push.",
    },
    house: {
      thing: "two balls in a sock",
      set: [
        "Put two tennis balls side by side in a sock and tie the end.",
        "Lie on your back with a ball under each hollow, just below your skull.",
        "Let your head rest on them. Use a pillow on each side if it wobbles.",
      ],
      move: "Turn your head a tiny bit left and right.",
      tip: "If it feels too strong, put a folded towel over the balls.",
    },
  },
  low: {
    ball: {
      set: [
        "Stand with your back to a wall, feet a step away from it.",
        "Put the ball beside your spine, between your lowest rib and your hip bone.",
        "Bend your knees a little and lean in lightly.",
      ],
      move: "Bend and straighten your knees slowly, a few centimetres each way.",
      tip: "Never put the ball on the spine or up on the ribs, and keep this one gentle.",
    },
    house: {
      thing: "ball in a sock",
      set: [
        "Drop a tennis ball into a long sock.",
        "Hang it over your shoulder so the ball sits beside your spine, below your ribs.",
        "Lean back on a wall lightly.",
      ],
      move: "Bend and straighten your knees slowly.",
      tip: "A tennis ball is softer than most massage balls, which suits this spot.",
    },
    hand: {
      set: [
        "Stand with your hands on your hips, thumbs behind you.",
        "Place your thumb or knuckles on the muscle beside your spine.",
        "Lean back into it a little.",
      ],
      move: "Make small slow circles, or sway your hips gently.",
      tip: "Swap to the ball if your thumb gets tired.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Reach behind you and rest it on the muscle beside your spine.",
        "Stay below your ribs. Your kidneys sit up under them.",
      ],
      move: "Glide slowly up and down the muscle. Lift off if it rattles on bone.",
      tip: "Rest it there with no pushing, and keep it short.",
    },
  },
  glute: {
    ball: {
      set: [
        "Stand side-on with the sore buttock towards a wall.",
        "Trap the ball between the wall and the upper outer part of your buttock.",
        "Lean in, with most of your weight on the leg nearest the wall.",
      ],
      move: "Bend your knees slowly to roll the ball a few centimetres.",
      tip: "Want more pressure? Sit on the floor with the ball under you instead, hands behind you.",
    },
    house: {
      thing: "tennis ball",
      set: [
        "Sit on a firm chair or the floor.",
        "Slide a tennis ball under the sore buttock, away from the bone you sit on.",
        "Lean gently towards that side.",
      ],
      move: "Rock slowly forward and back over the ball.",
      tip: "Take your phone and keys out of your back pocket first.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose a low speed.",
        "Stand with your weight on the other leg so the muscle goes soft.",
        "Rest it on the thick upper part of your buttock.",
      ],
      move: "Glide slowly from the middle out towards your hip.",
      tip: "Keep it off your tailbone and the bony outside of your hip.",
    },
    hand: {
      set: [
        "Lie on your other side with your knees bent.",
        "Make a loose fist and rest your knuckles on the sore spot.",
        "Let your weight sink in rather than pushing.",
      ],
      move: "Make slow circles with your knuckles.",
      tip: "This is a thick muscle, so the ball often works better than hands.",
    },
  },
  hamstring: {
    ball: {
      set: [
        "Sit on a firm chair with your feet flat.",
        "Put the ball under the middle of the sore thigh.",
        "Let your leg get heavy on it.",
      ],
      move: "Slowly straighten your knee, then lower it again.",
      tip: "Shift the ball a couple of centimetres at a time to find the tight band.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose a low speed.",
        "Sit on the edge of a chair with your leg relaxed.",
        "Rest it on the back of your thigh, from below.",
      ],
      move: "Glide slowly up and down the middle of the thigh.",
      tip: "Stop a hand’s width above the knee.",
    },
    house: {
      thing: "rolling pin",
      set: [
        "Sit on the edge of a chair with your heel on the floor.",
        "Hold a rolling pin at both ends under your thigh.",
        "Pull up gently into the muscle.",
      ],
      move: "Roll slowly up and down, away from the back of the knee.",
      tip: "A full water bottle works too.",
    },
    hand: {
      set: [
        "Sit with your knee bent and foot flat.",
        "Wrap both hands around the thigh with your fingertips underneath.",
        "Press up into the sore spot with your fingertips.",
      ],
      move: "Straighten your knee a little, then bend it again.",
      tip: "Rest your elbows on your legs to save your hands.",
    },
  },
  calf: {
    hand: {
      set: [
        "Sit and rest the sore ankle on your other knee.",
        "Hold the calf in both hands, thumbs on the sore spot.",
        "Squeeze gently and let your foot hang loose.",
      ],
      move: "Point your foot down, then pull it up slowly.",
      tip: "Work upwards from the ankle towards the knee.",
    },
    house: {
      thing: "rolling pin",
      set: [
        "Sit with your knee bent and your foot flat on the floor.",
        "Hold a rolling pin at both ends behind your calf.",
        "Pull it gently into the muscle.",
      ],
      move: "Roll slowly from above the ankle up towards the knee.",
      tip: "Stop below the soft hollow behind your knee.",
    },
    ball: {
      set: [
        "Sit on the floor with your leg out in front of you.",
        "Put the ball on a thick book, under the widest part of your calf.",
        "Let your leg rest on it.",
      ],
      move: "Roll your foot slowly in and out.",
      tip: "Cross your other leg on top only if it feels too light.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Sit with your ankle on your other knee.",
        "Rest it on the thick part of the calf.",
      ],
      move: "Glide slowly up towards the knee and stop before you reach it.",
      tip: "Keep it off the thin part near your ankle.",
    },
  },
  foot: {
    ball: {
      set: [
        "Sit on a chair with the ball on the floor.",
        "Rest the arch of your foot on it.",
        "Let the weight of your leg do the pressing.",
      ],
      move: "Roll slowly from the heel to the ball of the foot.",
      tip: "Stand up only when sitting feels easy, and hold on to something.",
    },
    house: {
      thing: "cold bottle",
      set: [
        "Take a full plastic bottle from the fridge and wear a sock.",
        "Sit down and lay the bottle on the floor.",
        "Rest your arch on it.",
      ],
      move: "Roll it slowly back and forth under your arch.",
      tip: "Always sit for this one, because a bottle can shoot out from under you.",
    },
    hand: {
      set: [
        "Sit and rest the sore foot on your other knee.",
        "Hold it in both hands with your thumbs on the arch.",
        "Press in with one thumb on top of the other.",
      ],
      move: "Slide your thumbs slowly from the heel towards the toes.",
      tip: "Pull your toes back with one hand and the tight band stands out.",
    },
  },
  chest: {
    ball: {
      set: [
        "Stand facing a wall or the edge of a door frame.",
        "Trap the ball on the outer chest, below your collarbone.",
        "Turn your head away and lean in lightly.",
      ],
      move: "Slowly slide that arm up the wall and down again.",
      tip: "Keep it on muscle. If you feel ribs or collarbone, move it.",
    },
    hand: {
      set: [
        "Sit up and let the sore arm rest in your lap.",
        "Reach across with your other hand to the outer chest.",
        "Press with flat fingers, or pinch the muscle near your armpit.",
      ],
      move: "Make slow circles with your fingertips.",
      tip: "Breathe in wide and you’ll feel the muscle stretch under your fingers.",
    },
  },
  forearm: {
    hand: {
      set: [
        "Rest your forearm on a table, palm down.",
        "Put your other thumb on the fleshy part below the elbow.",
        "Press in and hold.",
      ],
      move: "Bend your wrist slowly up and down.",
      tip: "Use a knuckle if your thumb gets tired.",
    },
    ball: {
      set: [
        "Put the ball on a table.",
        "Rest the fleshy part of your forearm on it.",
        "Lay your other hand on top for a little more weight.",
      ],
      move: "Roll slowly towards the wrist and stop halfway.",
      tip: "Do both sides of your forearm. The top is often tight from typing.",
    },
    house: {
      thing: "rolling pin",
      set: [
        "Lay a rolling pin or a tin on a table.",
        "Rest the fleshy part of your forearm on it.",
        "Let your arm get heavy.",
      ],
      move: "Roll slowly forward and back.",
      tip: "Turn your palm up, then down, to reach different muscles.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Rest your forearm on a table.",
        "Touch it lightly to the fleshy part below the elbow.",
      ],
      move: "Glide slowly towards the wrist and stop halfway.",
      tip: "Keep it off your elbow and wrist bones.",
    },
  },
  palm: {
    hand: {
      set: [
        "Rest the sore hand in your lap, palm up.",
        "Put your other thumb on the pad at the base of the thumb.",
        "Press in and hold.",
      ],
      move: "Slide your thumb slowly out towards the tip.",
      tip: "Do this one any time, but not while you’re driving.",
    },
    ball: {
      set: [
        "Put the ball on a table.",
        "Rest the pad below your thumb on it.",
        "Lean in a little with your arm straight.",
      ],
      move: "Roll it in small slow circles.",
      tip: "A smaller ball, like a golf ball, gets in deeper.",
    },
  },
  hip: {
    ball: {
      set: [
        "Stand with the front of the sore hip towards a wall, turned slightly side-on.",
        "Trap the ball just below and outside the bony point.",
        "Lean in lightly.",
      ],
      move: "Bend your knees slowly to roll the ball a few centimetres.",
      tip: "If you’re on bone, move the ball down and out a little.",
    },
    hand: {
      set: [
        "Lie on your back with your knees bent.",
        "Find the bony point at the front of your hip.",
        "Move just below and outside it and press with two fingers.",
      ],
      move: "Let your knee fall slowly out to the side and back.",
      tip: "The muscle softens when your knee is bent.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose the lowest speed.",
        "Sit down so the muscle goes soft.",
        "Rest it just below and outside the bony point.",
      ],
      move: "Glide slowly down the outer hip, away from your groin.",
      tip: "Lift off straight away if it buzzes on bone.",
    },
  },
  quad: {
    house: {
      thing: "rolling pin",
      set: [
        "Sit on a chair with your foot flat.",
        "Hold a rolling pin at both ends across your thigh.",
        "Press down gently.",
      ],
      move: "Roll slowly between the hip and just above the knee.",
      tip: "Pause for a few breaths when you find a tender spot.",
    },
    gun: {
      set: [
        "Fit the soft round head and choose a low speed.",
        "Sit with your leg relaxed.",
        "Rest it on the middle of your thigh.",
      ],
      move: "Glide slowly up and down, away from the kneecap.",
      tip: "Try the outer front of the thigh too. It’s often the tightest part.",
    },
    hand: {
      set: [
        "Sit with your foot flat.",
        "Put the heel of your hand on the sore spot, other hand on top.",
        "Lean your weight down through straight arms.",
      ],
      move: "Slide slowly towards the knee and stop a hand’s width above it.",
      tip: "A little moisturiser helps your hand glide.",
    },
    ball: {
      set: [
        "Sit with your leg stretched out.",
        "Put the ball on the sore spot and your palm on top of it.",
        "Lean down lightly.",
      ],
      move: "Roll the ball in slow circles under your palm.",
      tip: "Bend and straighten your knee while you hold for a deeper stretch.",
    },
  },
  shin: {
    hand: {
      set: [
        "Sit with your foot flat on the floor.",
        "Put both thumbs on the muscle just outside the bone.",
        "Press in gently and hold.",
      ],
      move: "Lift your toes, then lower them slowly.",
      tip: "This one gets tight from driving and lots of walking.",
    },
    house: {
      thing: "rolling pin",
      set: [
        "Sit with your foot flat on the floor.",
        "Hold a rolling pin along the outside of your shin.",
        "Press it into the muscle, not the bone.",
      ],
      move: "Roll slowly from below the knee to halfway down.",
      tip: "Go lightly. The muscle here is thin.",
    },
    ball: {
      set: [
        "Sit with your foot flat on the floor.",
        "Put the ball on the muscle just outside the bone.",
        "Hold it there with your palm.",
      ],
      move: "Roll it slowly down towards the ankle and stop halfway.",
      tip: "Lift your toes to check you’re on muscle.",
    },
  },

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
      thing: "umbrella handle",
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
      thing: "ball in a sock",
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
      thing: "ball in a sock",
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
    "One calf is swollen, warm and throbbing.",
    "stop",
    "Don’t massage it. That can be a blood clot, so call 111. If you’re also short of breath or have chest pain, call 999.",
  ],
  [
    "A tender lump like a pea inside a tight cord. Pressing it gives a dull ache you recognise.",
    "press",
    "That’s the classic knot. Hold it at about five out of ten.",
  ],
  [
    "Something hard with a clear edge that doesn’t give at all.",
    "move",
    "That’s bone. Move onto softer muscle.",
  ],
  [
    "A zing that shoots down your arm or leg.",
    "stop",
    "That’s a nerve sign. Come off it straight away.",
  ],
  [
    "A dull ache that spreads a little way from the spot while you press, then fades when you let go.",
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
