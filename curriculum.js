/* =========================================================================
   CURRICULUM  —  Castilian Spanish (Barcelona), travel-phrases-first.
   Organized as a TIERED SPIRAL (spec §1b): three PASSES — Survival, Comfort,
   Fluent — mirroring the Mexico pack. Core scenarios (food, money, directions)
   recur across passes at rising difficulty. Passes are pacing GUIDANCE, never
   locks; the exposure ladder handles difficulty. Item identity is the phrase
   (spain:slug), so items keep SRS history across this reshuffle.
   item = { es, en, note?, latam?, cat?, tier?, tags?, difficulty?, keywords?,
            contextEs?, contextEn?, variants?, anchor?, reply? }
   ========================================================================= */

/* ---- BARCELONA CAST (§9b.2) — fictional recurring characters; food/places are real.
   Cast names live ONLY in English scene/primer text, never in a graded `es` answer.
   - Andrés  — the taxi driver who picks you up at El Prat; dry, knows every shortcut. (ex-Jordi, canon 2026-07-21)
   - Marina  — Café Paloma's barista; young, fast, hums over the steam. She SINGS somewhere after dark.
   - Pau     — Marina's regular at Café Paloma; asks the overheard questions.
   - Rosa    — runs a tiny tasca (comedor) off the Barri Gòtic; feeds you like family.
   - Toni    — the bartender at a vermutería; pours vermut and opinions in equal measure.
   - Núria   — a vendor at La Boqueria market; will let you taste before you buy.
   - Montse  — the farmacéutica on the corner (night shift); unflappable in an emergency.
   Real anchors: pa amb tomàquet / pan con tomate, vermut, jamón, patatas bravas, cava,
   La Boqueria, el Barri Gòtic, Plaça Reial, la Sagrada Família, Montjuïc. ---- */

const CURRICULUM = {
  stages: [
    /* ============================ PASS 0 · SURVIVAL KIT ============================
       Chapter 0 (docs/tripfluent-stage0-content-map.md): 3 kit lessons + 7 pattern machines.
       Kit items MIGRATED from pass 1 (ids derive from es, so SRS history rides along). */
    {
      id: "sp-p0", pass: 0, title: "Survival kit", blurb: "The words and patterns that work everywhere. Your generators.",
      lessons: [
                  {
                    id: "sp0-first-words", topic: "Core basics", title: "First words",
                    primer: { scene: "The words you'll use before you're out of the airport. Hello, please, thank you, and the one that rescues most conversations: more slowly, please." },
                    beat: "Please, thanks, help. The universal kit.",
                    items: [
                      { es: "Hola", en: "Hello", tier: 1, tags: ["greetings"], contextEs: "Hola, buenos días", contextEn: "Hi, good morning" },
                      { es: "Buenos días", en: "Good morning", tier: 1, tags: ["greetings"], contextEs: "Buenos días, ¿qué tal?", contextEn: "Good morning, how are you?", keywords: ["días"] },
                      { es: "Buenas tardes", en: "Good afternoon", tier: 1, tags: ["greetings"], contextEs: "Buenas tardes, señor", contextEn: "Good afternoon, sir", keywords: ["tardes"] },
                      { es: "Buenas noches", en: "Good evening / night", tier: 1, tags: ["greetings"], contextEs: "Buenas noches, hasta mañana", contextEn: "Good night, see you tomorrow", keywords: ["noches"] },
                      { es: "Por favor", en: "Please", tier: 1, tags: ["politeness"], contextEs: "Un café, por favor", contextEn: "A coffee, please", keywords: ["por favor"] },
                      { es: "Gracias", en: "Thank you", tier: 1, tags: ["politeness"], contextEs: "Muchas gracias por todo", contextEn: "Thank you very much for everything", anchor: "'gratitude.'", variants: ["Muchas gracias"], reply: { es: "De nada", en: "You're welcome" } },
                      { es: "De nada", en: "You're welcome", tier: 1, tags: ["politeness"], contextEs: "Gracias. De nada.", contextEn: "Thanks. You're welcome." },
                      { es: "Perdón", en: "Excuse me / Sorry", tier: 1, tags: ["politeness"], contextEs: "Perdón, ¿me ayuda?", contextEn: "Excuse me, can you help me?", keywords: ["perdón"] },
                      { es: "Sí", en: "Yes", tier: 1, tags: ["basics"], contextEs: "Sí, por favor", contextEn: "Yes, please" },
                      { es: "No", en: "No", tier: 1, tags: ["basics"], contextEs: "No, gracias", contextEn: "No, thanks" },
                      { es: "¿Habla inglés?", en: "Do you speak English?", note: "Formal (usted). Polite default with strangers.", tier: 1, tags: ["communication"], contextEs: "Perdone, ¿habla inglés?", contextEn: "Excuse me, do you speak English?", anchor: "'inglés' = English.", keywords: ["inglés"] },
                      { es: "Buenos días, ¿cómo está?", en: "Good morning, how are you?", note: "The polite formal check-in. Safe with anyone.", tier: 1, tags: ["greetings"], keywords: ["cómo"] },
                      { es: "Muchas gracias, muy amable", en: "Thank you, that's very kind", note: "The thank-you that makes people smile. Worth the two extra words.", tier: 1, tags: ["politeness"], keywords: ["amable"] },
                    ]
                  },
                  {
                    id: "sp0-quiero", topic: "Core patterns", title: "Quiero ___",
                    primer: { scene: "The wanting machine. Point it at a coffee, a table, a train ticket, anything you can name or point to." },
                    beat: "The wanting machine. Point it at anything.",
                    machine: true, frame: "quiero ___",
                    frameGloss: "Quiero = I want. Works at every counter in the Spanish-speaking world.",
                    items: [
                      { es: "Quiero esto", en: "I want this one", narr: "The case is full of pastries", tier: 1, tags: ["core"], keywords: ["esto"], frame: "quiero ___", weld: { tags: ["deictic"], gloss: "this one" }, contextEs: "Quiero esto, por favor", contextEn: "I want this one, please", note: "Point at it. Esto plus a finger orders almost anything." },
                      { es: "Quiero un café", en: "I want a coffee", narr: "You reach the counter", tier: 1, tags: ["core"], keywords: ["café"], frame: "quiero ___", weld: { tags: ["bringable", "purchasable", "consumable"], indef: { es: "un café", en: "a coffee" } }, anchor: "Shortcut: Un café, por favor is a complete order too. The machine is optional; the noun is not." },
                      { es: "Quiero una mesa para dos", en: "I want a table for two", narr: "Two of you at the door", tier: 1, tags: ["core"], keywords: ["mesa"], frame: "quiero ___", weld: { tags: ["amenity"], indef: { es: "una mesa para dos", en: "a table for two" } } },
                      { es: "Quiero un taxi", en: "I want a taxi", narr: "A cab slows", tier: 1, tags: ["core"], keywords: ["taxi"], frame: "quiero ___", weld: { tags: ["service", "purchasable"], indef: { es: "un taxi", en: "a taxi" } } },
                    ]
                  },
                  {
                    id: "sp0-donde", topic: "Core patterns", title: "¿Dónde está ___?",
                    primer: { scene: "The finding machine. Ask where anything is, and know enough of the answer to start walking." },
                    beat: "The finding machine.",
                    machine: true, frame: "¿dónde está ___?",
                    // exchange reply-sets (chat, 2026-07-28): heard-only, no SRS homes; reuseId welds where a reply IS a taught item
                    replies: [
                      { es: "A la derecha, al final de la calle", en: "Right, at the end of the street", target: { q: "Which way?", options: [{ t: "Right, at the end of the street", ok: 1 }, { t: "Left, at the corner", ok: 0 }, { t: "Straight ahead", ok: 0 }] } },
                      { es: "Todo recto, cinco minutos", en: "Straight ahead, five minutes", target: { q: "Which way?", options: [{ t: "Straight on, 5 minutes", ok: 1 }, { t: "To the right, 5 minutes", ok: 0 }, { t: "It's far away", ok: 0 }] } },
                      { es: "La segunda calle a la izquierda", en: "Second street on the left", target: { q: "Which way?", options: [{ t: "Second street left", ok: 1 }, { t: "Second street right", ok: 0 }, { t: "At the square", ok: 0 }] } },
                      { es: "Está cerca, en la esquina", en: "It's close, on the corner", target: { q: "Where?", options: [{ t: "Nearby, on the corner", ok: 1 }, { t: "Far, at the station", ok: 0 }, { t: "Inside the square", ok: 0 }] } },
                      { es: "Está lejos. Mejor un taxi", en: "It's far. Better take a taxi", target: { q: "Where?", options: [{ t: "Far: take a taxi", ok: 1 }, { t: "Very close", ok: 0 }, { t: "It's closed today", ok: 0 }] }, note: "mejor is heard-content; the target rides lejos + taxi" },
                    ],
                    frameGloss: "¿Dónde está...? = where is...? Point it at anything lost.",
                    items: [
                      { es: "¿Dónde está el baño?", en: "Where is the bathroom?", narr: "Two unmarked doors", tier: 1, tags: ["core"], keywords: ["baño"], frame: "¿dónde está ___?", weld: { tags: ["place"], indef: { es: "un baño", en: "a bathroom" } }, note: "In Spain you will also hear el servicio for a restaurant loo." },
                      { es: "¿Dónde está la estación?", en: "Where is the train station?", narr: "The last three turns were guesses", tier: 1, tags: ["core"], keywords: ["estación"], frame: "¿dónde está ___?", weld: { tags: ["place"] } },
                      { es: "¿Dónde está mi hotel?", en: "Where is my hotel?", narr: "The map died with your phone", tier: 1, tags: ["core"], keywords: ["hotel"], frame: "¿dónde está ___?", weld: { tags: ["place"] } },
                      { es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?", narr: "You need the green cross", tier: 1, tags: ["emergency", "health", "directions"], keywords: ["dónde", "farmacia"], frame: "¿dónde está ___?", weld: { tags: ["place"], indef: { es: "una farmacia", en: "a pharmacy" } } },
                    ]
                  },
                  {
                    id: "sp0-numbers", topic: "Core numbers", title: "Numbers that pay",
                    primer: { scene: "Numbers are money here. Prices, room numbers, platforms, tips. These pay for themselves on day one." },
                    beat: "Count it: platforms, times, tables, tips.",
                    items: [
                      { es: "uno", en: "one", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Uno, por favor", contextEn: "One, please" },
                      { es: "dos", en: "two", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Una mesa para dos", contextEn: "A table for two" },
                      { es: "tres", en: "three", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Tres cañas, por favor", contextEn: "Three beers, please" },
                      { es: "cuatro", en: "four", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Somos cuatro", contextEn: "There are four of us" },
                      { es: "cinco", en: "five", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Cinco euros", contextEn: "Five euros" },
                      { es: "seis", en: "six", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "A las seis", contextEn: "At six" },
                      { es: "siete", en: "seven", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Siete de la tarde", contextEn: "Seven in the evening" },
                      { es: "ocho", en: "eight", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "A las ocho", contextEn: "At eight" },
                      { es: "nueve", en: "nine", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Abre a las nueve", contextEn: "It opens at nine" },
                      { es: "diez", en: "ten", tier: 1, tags: ["numbers"], difficulty: 1, contextEs: "Diez euros", contextEn: "Ten euros" },
                      { es: "¿Me lo puede escribir?", en: "Can you write it down?", note: "The numbers rescue. Prices survive any accent when they're on paper.", tier: 1, tags: ["numbers"], keywords: ["escribir"] },
                      { es: "¿Cuánto es en total?", en: "How much is it all together?", tier: 1, tags: ["numbers","money"], keywords: ["total"] },
                    ]
                  },
                  {
                    id: "sp0-cuanto", topic: "Core patterns", title: "¿Cuánto cuesta ___?",
                    primer: { scene: "The price machine. Nothing in Spain will have a price you can't ask about." },
                    beat: "The price machine.",
                    machine: true, frame: "¿cuánto cuesta ___?",
                    // exchange reply-sets (chat, 2026-07-28): heard-only, no SRS homes; reuseId welds where a reply IS a taught item
                    replies: [
                      { es: "Son dos con cincuenta", en: "That's two fifty", target: { q: "How much?", options: [{ t: "€2.50", ok: 1 }, { t: "€5.20", ok: 0 }, { t: "€3.50", ok: 0 }] } },
                      { es: "Diez euros", en: "Ten euros", target: { q: "How much?", options: [{ t: "€10", ok: 1 }, { t: "€2", ok: 0 }, { t: "€6", ok: 0 }] } },
                      { es: "Son cinco con veinte", en: "That's five twenty", target: { q: "How much?", options: [{ t: "€5.20", ok: 1 }, { t: "€2.50", ok: 0 }, { t: "€5.50", ok: 0 }] }, reuseId: "spain:son-cinco-con-veinte" },
                      { es: "Son veinte con diez", en: "That's twenty ten", target: { q: "How much?", options: [{ t: "€20.10", ok: 1 }, { t: "€10.20", ok: 0 }, { t: "€20.50", ok: 0 }] } },
                      { es: "Son tres euros", en: "That's three euros", target: { q: "How much?", options: [{ t: "€3", ok: 1 }, { t: "€6", ok: 0 }, { t: "€7", ok: 0 }] } },
                      { es: "Cincuenta euros la noche", en: "Fifty a night", target: { q: "How much?", options: [{ t: "€50 per night", ok: 1 }, { t: "€15 per night", ok: 0 }, { t: "€100 per night", ok: 0 }] }, note: "habitación filler's natural reply" },
                    ],
                    frameGloss: "¿Cuánto cuesta...? = how much is...? Ask before you nod.",
                    items: [
                      { es: "¿Cuánto cuesta esto?", en: "How much is this?", narr: "The tag is missing", tier: 1, tags: ["core"], keywords: ["cuesta"], frame: "¿cuánto cuesta ___?", weld: { tags: ["deictic"], gloss: "this one" }, note: "Esto again. Point, ask, decide." },
                      { es: "¿Cuánto cuesta la entrada?", en: "How much is the entrance ticket?", narr: "You reach the ticket window", tier: 1, tags: ["core"], keywords: ["entrada"], frame: "¿cuánto cuesta ___?", weld: { tags: ["purchasable", "place"], def: { es: "la entrada", en: "the entrance" }, indef: { es: "una entrada", en: "a ticket" } } },
                      { es: "¿Cuánto cuesta un billete?", en: "How much is a ticket?", narr: "Nothing is posted", tier: 1, tags: ["core"], keywords: ["billete"], frame: "¿cuánto cuesta ___?", weld: { tags: ["purchasable"], indef: { es: "un billete", en: "a ticket" } } },
                      { es: "¿Cuánto cuesta la habitación?", en: "How much is the room?", narr: "The desk clerk waits", tier: 1, tags: ["core"], keywords: ["habitación"], frame: "¿cuánto cuesta ___?", weld: { tags: ["place", "purchasable"], def: { es: "la habitación", en: "the room" }, indef: { es: "una habitación", en: "a room" } } },
                    ]
                  },
                  {
                    id: "sp0-metraer", topic: "Core patterns", title: "¿Me puede traer ___?",
                    primer: { scene: "The bring-me machine. Polite enough for anywhere, strong enough to get the check." },
                    beat: "The bring-me machine. Your table workhorse.",
                    machine: true, frame: "¿me puede traer ___?",
                    // exchange reply-sets (chat, 2026-07-28): heard-only, no SRS homes; reuseId welds where a reply IS a taught item
                    replies: [
                      { es: "Ahora mismo", en: "Right away", target: { q: "When is it coming?", options: [{ t: "Right away", ok: 1 }, { t: "In an hour", ok: 0 }, { t: "It's not available", ok: 0 }] }, reuseId: "spain:ahora-mismo" },
                      { es: "Claro, ahora se la traigo", en: "Of course, bringing it now", target: { q: "What did they say?", options: [{ t: "Yes, it's coming", ok: 1 }, { t: "They don't have it", ok: 0 }, { t: "Pay first", ok: 0 }] } },
                      { es: "Marchando", en: "Coming right up", target: { q: "What did they say?", options: [{ t: "On its way", ok: 1 }, { t: "We're closed", ok: 0 }, { t: "Wrong table", ok: 0 }] }, note: "the bar-counter word; pure Spain" },
                      { es: "¿Le pongo algo más?", en: "Shall I get you anything else?", target: { q: "What are they asking?", options: [{ t: "Do you want anything else?", ok: 1 }, { t: "Are you paying now?", ok: 0 }, { t: "Is the table free?", ok: 0 }] }, reuseId: "spain:le-pongo-algo-mas" },
                      { es: "Lo siento, no queda", en: "Sorry, there's none left", target: { q: "What did they say?", options: [{ t: "None left", ok: 1 }, { t: "Right away", ok: 0 }, { t: "It's on the house", ok: 0 }] } },
                      { es: "Aquí tiene", en: "Here you go", target: { q: "What did they say?", options: [{ t: "Here it is", ok: 1 }, { t: "Take it away", ok: 0 }, { t: "How many?", ok: 0 }] }, reuseId: "spain:aqui-tiene" },
                    ],
                    frameGloss: "¿Me puede traer...? = could you bring me...? The polite ask that works on anyone.",
                    items: [
                      { es: "¿Me puede traer la cuenta?", en: "Could you bring me the check?", narr: "The waiter passes close", tier: 1, tags: ["core"], keywords: ["cuenta"], frame: "¿me puede traer ___?", weld: { tags: ["bringable"] }, variants: ["¿Me trae la cuenta?"], note: "Me trae...? is the shorter version of the same ask. Both are right.", anchor: "traer is to bring. You are asking them to bring it, not going to get it." },
                      { es: "¿Me puede traer agua?", en: "Could you bring me water?", narr: "The glasses are empty", tier: 1, tags: ["core"], keywords: ["agua"], frame: "¿me puede traer ___?", weld: { tags: ["bringable", "consumable"], indef: { es: "agua", en: "water" } }, variants: ["¿Me trae agua?"] },
                      { es: "¿Me puede traer el menú?", en: "Could you bring me the menu?", narr: "No menus on the table", tier: 1, tags: ["core"], keywords: ["menú"], frame: "¿me puede traer ___?", weld: { tags: ["bringable"], indef: { es: "un menú", en: "a menu" } }, variants: ["¿Me trae el menú?"] },
                      { es: "¿Me puede traer otra caña?", en: "Could you bring me another beer?", narr: "The first round is gone", tier: 1, tags: ["core"], keywords: ["caña"], frame: "¿me puede traer ___?", weld: { tags: ["bringable", "consumable"] }, variants: ["¿Me trae otra caña?"], note: "A caña is the small draft beer Spain actually orders." },
                    ]
                  },
                  {
                    id: "sp0-hay", topic: "Core patterns", title: "¿Hay ___?",
                    primer: { scene: "The is-there machine. One little word opens every \"does this place have...\" question you'll ever need." },
                    beat: "The is-there machine.",
                    machine: true, frame: "¿hay ___?",
                    // exchange reply-sets (chat, 2026-07-28): heard-only, no SRS homes; reuseId welds where a reply IS a taught item
                    replies: [
                      { es: "Sí, al fondo a la derecha", en: "Yes, at the back on the right", target: { q: "Is there one?", options: [{ t: "Yes: at the back, right side", ok: 1 }, { t: "No, none here", ok: 0 }, { t: "Yes: upstairs on the left", ok: 0 }] }, note: "fondo is heard-content; derecha carries the target" },
                      { es: "No, no hay. Pero hay una cerca", en: "No, but there's one nearby", target: { q: "Is there one?", options: [{ t: "Not here, but one nearby", ok: 1 }, { t: "Yes, right here", ok: 0 }, { t: "No, none in town", ok: 0 }] } },
                      { es: "Sí, la contraseña está en el ticket", en: "Yes, the password's on the receipt", target: { q: "Is there wifi?", options: [{ t: "Yes: password on the receipt", ok: 1 }, { t: "No wifi here", ok: 0 }, { t: "Ask at the bar", ok: 0 }] } },
                      { es: "Sí, ¿para cuántos?", en: "Yes, for how many?", target: { q: "Is there a table?", options: [{ t: "Yes: how many people?", ok: 1 }, { t: "No tables tonight", ok: 0 }, { t: "Only at the bar", ok: 0 }] } },
                      { es: "Sí, tenemos. Un momento", en: "Yes we have some. One moment", target: { q: "Anything gluten-free?", options: [{ t: "Yes, one moment", ok: 1 }, { t: "No, nothing", ok: 0 }, { t: "Only the bread", ok: 0 }] } },
                    ],
                    frameGloss: "¿Hay...? = is there...? Availability in one word.",
                    items: [
                      { es: "¿Hay wifi?", en: "Is there wifi?", narr: "Your phone shows one bar", tier: 1, tags: ["core"], keywords: ["wifi"], frame: "¿hay ___?", weld: { tags: ["amenity"] }, contextEs: "¿Hay wifi aquí?", contextEn: "Is there wifi here?" },
                      { es: "¿Hay una farmacia cerca?", en: "Is there a pharmacy nearby?", narr: "A headache builds", tier: 1, tags: ["core"], keywords: ["farmacia", "cerca"], frame: "¿hay ___?" },
                      { es: "¿Hay mesa?", en: "Is there a table?", narr: "The room looks full", tier: 1, tags: ["core"], keywords: ["mesa"], frame: "¿hay ___?", contextEs: "¿Hay mesa para dos?", contextEn: "Is there a table for two?" },
                      { es: "¿Hay algo sin gluten?", en: "Is there anything gluten-free?", narr: "You need to be sure", tier: 1, tags: ["core"], keywords: ["gluten"], frame: "¿hay ___?", weld: { tags: ["consumable"], indef: { es: "algo sin gluten", en: "something gluten-free" } } },
                    ]
                  },
                  {
                    id: "sp0-aquehora", topic: "Core patterns", title: "¿A qué hora ___?",
                    primer: { scene: "The when machine. Opening times, closing times, the last train back." },
                    beat: "The when machine.",
                    machine: true, frame: "¿a qué hora ___?",
                    // exchange reply-sets (chat, 2026-07-28): heard-only, no SRS homes; reuseId welds where a reply IS a taught item
                    replies: [
                      { es: "A las ocho de la noche", en: "At eight in the evening", target: { q: "When?", options: [{ t: "8 in the evening", ok: 1 }, { t: "8 in the morning", ok: 0 }, { t: "10 at night", ok: 0 }] } },
                      { es: "Abre a las diez", en: "It opens at ten", target: { q: "When?", options: [{ t: "Opens at 10", ok: 1 }, { t: "Closes at 10", ok: 0 }, { t: "Opens at 2", ok: 0 }] } },
                      { es: "Está cerrado hasta las cinco", en: "Closed until five", target: { q: "What did they say?", options: [{ t: "Closed until 5", ok: 1 }, { t: "Open until 5", ok: 0 }, { t: "Closing right now", ok: 0 }] }, reuseId: "spain:esta-cerrado-hasta-las-cinco" },
                      { es: "El tren sale a las dos y media", en: "The train leaves at half past two", target: { q: "When?", options: [{ t: "2:30", ok: 1 }, { t: "2:00", ok: 0 }, { t: "3:30", ok: 0 }] } },
                      { es: "Empieza a las nueve", en: "It starts at nine", target: { q: "When?", options: [{ t: "Starts at 9", ok: 1 }, { t: "Ends at 9", ok: 0 }, { t: "Starts at 5", ok: 0 }] } },
                      { es: "Cierra a mediodía los domingos", en: "Closes at midday on Sundays", target: { q: "What did they say?", options: [{ t: "Closes midday Sunday", ok: 1 }, { t: "Open all Sunday", ok: 0 }, { t: "Closes at 2", ok: 0 }] }, note: "the stretch reply; cut if it tests hot" },
                    ],
                    frameGloss: "¿A qué hora...? = at what time...? Opens, closes, leaves: the schedule machine.",
                    items: [
                      { es: "¿A qué hora abre?", en: "What time does it open?", narr: "The gate is down", tier: 1, tags: ["time"], keywords: ["hora", "abre"], reply: { es: "A las nueve de la mañana", en: "At nine in the morning" }, frame: "¿a qué hora ___?" },
                      { es: "¿A qué hora cierra?", en: "What time does it close?", narr: "The afternoon is short", tier: 1, tags: ["core"], keywords: ["cierra"], frame: "¿a qué hora ___?" },
                      { es: "¿A qué hora sale el tren?", en: "What time does the train leave?", narr: "The departures board is blank", tier: 1, tags: ["core"], keywords: ["sale", "tren"], frame: "¿a qué hora ___?" },
                      { es: "¿A qué hora empieza?", en: "What time does it start?", narr: "The doors are still shut", tier: 1, tags: ["core"], keywords: ["empieza"], frame: "¿a qué hora ___?" },
                    ]
                  },
                  {
                    id: "sp0-necesito", topic: "Core patterns", title: "Necesito ___",
                    primer: { scene: "The need machine, for when wanting is too polite." },
                    beat: "The need machine.",
                    machine: true, frame: "necesito ___",
                    frameGloss: "Necesito = I need. For when wanting is too polite.",
                    items: [
                      { es: "Necesito ayuda", en: "I need help", narr: "The suitcase won't budge", tier: 1, tags: ["core"], keywords: ["ayuda"], frame: "necesito ___", contextEs: "Necesito ayuda, por favor", contextEn: "I need help, please" },
                      { es: "Necesito un médico", en: "I need a doctor", narr: "This cannot wait", tier: 1, tags: ["emergency", "health"], keywords: ["médico"], variants: ["Necesito un doctor"], frame: "necesito ___", weld: { tags: ["person", "service"], indef: { es: "un médico", en: "a doctor" } } },
                      { es: "Necesito un taxi", en: "I need a taxi", narr: "The metro just closed", tier: 1, tags: ["core"], keywords: ["taxi"], frame: "necesito ___", weld: { tags: ["service", "purchasable"], indef: { es: "un taxi", en: "a taxi" } } },
                      { es: "Necesito un cargador", en: "I need a charger", narr: "Your phone shows 2%", tier: 1, tags: ["core"], keywords: ["cargador"], frame: "necesito ___", weld: { tags: ["bringable", "purchasable"], indef: { es: "un cargador", en: "a charger" } }, note: "The dead-phone phrase. Learn it before you need it." },
                      { es: "Necesito ir al aeropuerto", en: "I need to go to the airport", narr: "The flight is at nine", note: "The machine takes verbs too: necesito ir, necesito cambiar, necesito volver.", tier: 1, tags: ["core"], keywords: ["ir"], frame: "necesito ___", weld: { tags: ["verbal"] } },
                    ]
                  },
                  {
                    id: "sp0-wrong", topic: "Core phrases", title: "When it goes wrong",
                    primer: { scene: "Lost bag, wrong turn, missed train. A small kit for bad moments, so a bad moment stays small." },
                    beat: "What they'll say to you, and what to say back.",
                    items: [
                      { es: "¿Algo más?", en: "Anything else?", tier: 1, tags: ["social", "restaurant"], contextEs: "¿Algo más? No, gracias.", contextEn: "Anything else? No, thanks.", keywords: ["más"] },
                      { es: "Aquí tiene", en: "Here you go", tier: 1, tags: ["social", "restaurant"], contextEs: "Aquí tiene su cambio", contextEn: "Here's your change", keywords: ["tiene"], note: "You'll say it handing over money; you'll hear it getting your change back. Both directions, same phrase." },
                      { es: "Un momento", en: "One moment", tier: 1, tags: ["social"], contextEs: "Un momento, por favor", contextEn: "One moment, please", keywords: ["momento"] },
                      { es: "¿Está todo bien?", en: "Is everything okay?", tier: 1, tags: ["social", "restaurant"], contextEs: "¿Está todo bien? Sí, gracias.", contextEn: "Is everything okay? Yes, thanks.", keywords: ["todo"] },
                      { es: "Que aproveche", en: "Enjoy your meal", note: "Spain's 'bon appétit'.", tier: 1, tags: ["social", "food"], keywords: ["aproveche"] },
                      { es: "Dígame", en: "Go ahead / Tell me", note: "Shopkeepers & phone calls say this to mean 'how can I help?'", tier: 1, tags: ["social", "politeness"], keywords: ["dígame"] },
                      { es: "Pase, pase", en: "Come in / Go ahead", tier: 1, tags: ["social", "politeness"], contextEs: "Pase, pase, siéntese", contextEn: "Come in, come in, sit down", keywords: ["pase"] },
                      { es: "Ayuda", en: "Help", tier: 1, tags: ["emergency"], contextEs: "¡Ayuda, por favor!", contextEn: "Help, please!", keywords: ["ayuda"] },
                      { es: "Llame a la policía", en: "Call the police", note: "Emergency number in Spain is 112.", tier: 1, tags: ["emergency"], keywords: ["policía"] },
                      { es: "Es una emergencia", en: "It's an emergency", tier: 1, tags: ["emergency"], contextEs: "Por favor, es una emergencia", contextEn: "Please, it's an emergency", keywords: ["emergencia"] },
                    ]
                  },
      ]
    },
    /* ============================ PASS 1 · SURVIVAL ============================ */
    {
      id: "sp-p1", pass: 1, title: "Essentials", blurb: "The words that keep you alive on day one.",
      lessons: [
        {
          id: "s1-rescue", topic: "How do you say", title: "I only speak a little",
          reward: "Now you can confess your Spanish is bad, in Spanish. Meta. Keep going so you don't have to.",
          primer: { scene: "Rosa, who runs the little tasca on the corner, just reeled off today's specials, and you caught maybe one word. She waits, order pad in hand, patient.", mission: "Admit your Spanish is shaky, and ask her to slow down.", guessItem: "¿Puede repetir, por favor?" },
          items: [
            { es: "Hablo solo un poco de español", en: "I only speak a little Spanish", tier: 2, tags: ["communication"], keywords: ["español"] },
            { es: "¿Cómo se dice...?", en: "How do you say...?", tier: 2, tags: ["communication"], keywords: ["dice"] },
            { es: "¿Puede repetir, por favor?", en: "Can you repeat that, please?", tier: 2, tags: ["communication"], keywords: ["repetir"], variants: ["¿Me lo repite, por favor?"] },
            { es: "Más despacio, por favor", en: "Slower, please", tier: 2, tags: ["communication"], keywords: ["despacio"] },
            { es: "¿Qué significa?", en: "What does it mean?", tier: 2, tags: ["communication"], contextEs: "¿Qué significa esta palabra?", contextEn: "What does this word mean?", keywords: ["significa"] },
            { es: "No entiendo", en: "I don't understand", tier: 1, tags: ["communication"], contextEs: "Perdón, no entiendo bien", contextEn: "Sorry, I don't understand well", keywords: ["entiendo"] },
            { es: "No lo sé", en: "I don't know", tier: 1, tags: ["communication"], contextEs: "No lo sé, lo siento", contextEn: "I don't know, sorry", keywords: ["sé"] },
            { es: "¿Cómo se escribe?", en: "How do you spell it?", tier: 1, tags: ["communication"], keywords: ["escribe"] },
          ]
        },
        {
          id: "sp-table", topic: "Restaurant · Ordering", title: "First words at the table",
          reward: "You can get a table, order, ask for the check, and flag your shellfish allergy. Night one at the tapas bar: handled.",
          primer: { scene: "It's packed at Rosa's tasca. She wipes down a table, waves you into a chair, and sets down pa amb tomàquet, the tomato bread that arrives with everything here. Don't ask for butter. '¿Para cuántos?' she asks.", mission: "Get a table, order, and warn her about the shellfish before anything arrives.", guessItem: "Soy alérgico al marisco" },
          items: [
            { es: "Una mesa para dos, por favor", en: "A table for two, please", tier: 2, tags: ["restaurant", "food"], keywords: ["mesa"], variants: ["Mesa para dos, por favor"] },
            { es: "La carta, por favor", en: "The menu, please", note: "In Spain 'la carta' = the menu. 'El menú' usually means the fixed menú del día.", tier: 2, tags: ["restaurant", "food"], keywords: ["carta"], variants: ["¿Me trae la carta?"] },
            { es: "Agua sin gas", en: "Still water (no bubbles)", tier: 1, tags: ["drink", "restaurant"], contextEs: "Una botella de agua sin gas", contextEn: "A bottle of still water", keywords: ["agua"] },
            { es: "La cuenta, por favor", en: "The check, please", tier: 2, tags: ["restaurant", "money"], keywords: ["cuenta"], variants: ["¿Me trae la cuenta?"] },
            { es: "Tengo alergia al marisco", en: "I have an allergy to shellfish", variants: ["Soy alérgico al marisco", "Soy alérgica al marisco"], note: "Also: soy alérgico or alérgica, whichever matches you.", tier: 2, tags: ["dietary", "health"], anchor: "Alergia is the noun, so tengo alergia works for everyone. Soy alérgico changes with the speaker.", keywords: ["alergia", "marisco"] },
            { es: "Sin gluten", en: "Gluten-free", tier: 1, tags: ["dietary", "food"], contextEs: "¿Tienen algo sin gluten?", contextEn: "Do you have anything gluten-free?", keywords: ["gluten"] },
            { es: "Para compartir", en: "To share", note: "One plate with two forks is a completely normal tapas order.", tier: 1, tags: ["restaurant","food"], keywords: ["compartir"] },
            { es: "Un poco más de pan, por favor", en: "A little more bread, please", tier: 1, tags: ["restaurant","food"], keywords: ["pan"] },
            { es: "\u00bfDentro o fuera?", en: "Inside or outside?", tier: 2, tags: ["restaurant"], keywords: ["dentro"], note: "What the host asks. Terraza is the answer everyone wants." },
            { es: "En la terraza, por favor", en: "On the terrace, please", tier: 2, tags: ["restaurant"], keywords: ["terraza"], variants: ["Dentro, por favor"], narr: "The host looks up from the book" },
          ]
        },
        {
          id: "s2-bathroom", topic: "Restaurant · Bathrooms", title: "Where's the loo",
          reward: "You can find a bathroom and read a door. Push vs. pull humiliation: avoided.",
          primer: { scene: "Two unmarked doors at the back of Rosa's place, and a waiter squeezing past with a tray of vermut. The signs, when you find them, might not even be in Spanish. This is Catalonia. Pick the right door before you push.", mission: "Ask where the loo is, and go in the right door every time.", guessItem: "Entrada" },
          items: [
            { es: "¿Dónde está el servicio?", en: "Where is the bathroom?", note: "Spain says 'el servicio / los servicios'. Signs read 'Aseos'.", latam: "Latin America: '¿Dónde está el baño?'", tier: 1, tags: ["bathroom", "directions"], keywords: ["dónde", "servicio"], reply: { es: "Al fondo a la derecha", en: "At the back on the right" } },
            { es: "los aseos", en: "the restrooms", tier: 1, tags: ["bathroom", "signs"], contextEs: "Los aseos están al fondo", contextEn: "The restrooms are at the back", keywords: ["aseos"] },
            { es: "Caballeros", en: "Men", tier: 1, tags: ["bathroom", "signs"], contextEs: "El aseo de caballeros", contextEn: "The men's room", keywords: ["caballeros"] },
            { es: "Señoras", en: "Women", tier: 1, tags: ["bathroom", "signs"], contextEs: "El aseo de señoras", contextEn: "The women's room", keywords: ["señoras"] },
            { es: "Salida", en: "Exit", cat: "Catalan sign: 'Sortida'.", tier: 1, tags: ["signs"], contextEs: "La salida está por allí", contextEn: "The exit is over there", keywords: ["salida"] },
            { es: "Entrada", en: "Entrance", cat: "Catalan sign: 'Entrada'.", tier: 1, tags: ["signs"], contextEs: "La entrada principal", contextEn: "The main entrance", anchor: "'entrada' = entrance (to enter).", keywords: ["entrada"] },
            { es: "Empujar", en: "Push", tier: 1, tags: ["signs"], contextEs: "La puerta dice 'empujar'", contextEn: "The door says 'push'", keywords: ["empujar"] },
            { es: "Tirar", en: "Pull", note: "On doors 'Tirar' = pull. Confusingly it also means 'to throw'.", tier: 1, tags: ["signs"], contextEs: "La puerta dice 'tirar'", contextEn: "The door says 'pull'", keywords: ["tirar"] },
            { es: "¿Me da la llave del servicio?", en: "Can I have the bathroom key?", note: "Cafés often keep the loo locked. The key lives behind the counter.", tier: 1, tags: ["restaurant"], keywords: ["llave","servicio"] },
          ]
        },
        {
          id: "sp-cash", topic: "Numbers, money & paying", title: "Euros & paying cash",
          reward: "Euros, cash, and the total, you can pay without pointing at the till.",
          primer: { scene: "At La Boquería, Núria weighs out a paper cone of jamón and holds out her hand. Taped to her stall: a hand-lettered 'solo efectivo.'", mission: "Handle euros and pay Núria in cash without fumbling.", guessItem: "el cambio" },
          items: [
            { es: "¿Cuánto cuesta?", en: "How much is it?", tier: 2, tags: ["money", "shopping"], keywords: ["cuánto", "cuesta"], variants: ["¿Qué precio tiene?"], reply: { es: "Son cinco euros", en: "It's five euros" } },
            { es: "en efectivo", en: "in cash", tier: 2, tags: ["money"], keywords: ["efectivo"], contextEs: "Voy a pagar en efectivo", contextEn: "I'll pay in cash" },
            { es: "veinte", en: "twenty", tier: 1, tags: ["numbers", "money"], contextEs: "Veinte euros", contextEn: "Twenty euros" },
            { es: "cincuenta", en: "fifty", tier: 1, tags: ["numbers", "money"], contextEs: "Cincuenta euros", contextEn: "Fifty euros" },
            { es: "cien", en: "one hundred", tier: 1, tags: ["numbers", "money"], contextEs: "Cien euros", contextEn: "One hundred euros", anchor: "'century / percent', 100." },
            { es: "el cambio", en: "the change", tier: 2, tags: ["money"], keywords: ["cambio"] },
            { es: "¿Me cobra, por favor?", en: "Will you charge me, please?", tier: 2, tags: ["money", "shopping"], keywords: ["cobra"], note: "The everyday Spain way to ask to pay at a counter or bar. Literally 'will you charge me'." },
            { es: "¿Tiene cambio de cincuenta?", en: "Do you have change for a fifty?", tier: 2, tags: ["money"], keywords: ["cambio","cincuenta"] },
            { es: "un billete de veinte", en: "a twenty-euro note", note: "Yes, the same word as a train ticket. Money and tickets are both 'billetes'.", tier: 2, tags: ["money"], keywords: ["billete","veinte"] },
          ]
        },
        {
          id: "s3-directions", topic: "Walking directions", title: "Which way?",
          primer: { scene: "You ask Marina how to find the Sagrada Família and she answers with her hands as much as her words: right at the corner, left at the plaza, straight on until the towers find you. Somewhere in the middle you'll get lost. That's the good part.", mission: "Ask Marina the way, then survive the answer: right, left, straight ahead.", guessItem: "la plaza" },
          reward: "Left, right, straight ahead, you can now get lost on purpose. Gaudí's buildings await.",
          items: [
            { es: "¿Cómo llego a...?", en: "How do I get to...?", tier: 2, tags: ["directions"], keywords: ["llego"] },
            { es: "a la derecha", en: "to the right", tier: 1, tags: ["directions"], contextEs: "Gire a la derecha", contextEn: "Turn right", keywords: ["derecha"] },
            { es: "a la izquierda", en: "to the left", tier: 1, tags: ["directions"], contextEs: "Gire a la izquierda", contextEn: "Turn left", keywords: ["izquierda"] },
            { es: "todo recto", en: "straight ahead", latam: "Latin America: 'todo derecho' / 'derecho'.", tier: 1, tags: ["directions"], contextEs: "Siga todo recto", contextEn: "Go straight ahead", keywords: ["recto"] },
            { es: "¿Está lejos?", en: "Is it far?", tier: 1, tags: ["directions"], keywords: ["lejos"], reply: { es: "No, está aquí cerca", en: "No, it's close by" } },
            { es: "cerca", en: "near", tier: 1, tags: ["directions"], contextEs: "Está aquí cerca", contextEn: "It's close by", keywords: ["cerca"] },
            { es: "la esquina", en: "the corner", tier: 2, tags: ["directions"], contextEs: "En la esquina, a la derecha", contextEn: "At the corner, on the right", keywords: ["esquina"] },
            { es: "la plaza", en: "the square", tier: 1, tags: ["directions", "sights"], contextEs: "La plaza está cerca", contextEn: "The square is nearby", keywords: ["plaza"] },
            { es: "La segunda calle a la derecha", en: "The second street on the right", tier: 1, tags: ["directions"], keywords: ["calle","segunda"] },
            { es: "Está al final de la calle", en: "It's at the end of the street", tier: 1, tags: ["directions"], keywords: ["final"] },
          ]
        },
        {
          id: "s3-airport", topic: "Transport · Airport signs", title: "Reading the airport",
          reward: "Arrivals, departures, your gate, all decoded. You will not miss the flight because of a sign.",
          primer: { scene: "You step off the plane at El Prat into a wall of signage, half Spanish, half Catalan. Somewhere past security, Andrés is waiting with a cab.", mission: "Read the signs, departures, arrivals, security, customs.", guessItem: "Control de seguridad" },
          items: [
            { es: "Salidas", en: "Departures", cat: "Catalan: 'Sortides'.", tier: 1, tags: ["airport", "signs"], contextEs: "La sala de salidas", contextEn: "The departures hall", keywords: ["salidas"] },
            { es: "Llegadas", en: "Arrivals", cat: "Catalan: 'Arribades'.", tier: 1, tags: ["airport", "signs"], contextEs: "La zona de llegadas", contextEn: "The arrivals area", keywords: ["llegadas"] },
            { es: "Puerta de embarque", en: "Boarding gate", tier: 2, tags: ["airport", "signs"], keywords: ["puerta", "embarque"] },
            { es: "Facturación", en: "Check-in (bag drop)", latam: "Latin America: 'registro' / 'check-in'.", tier: 1, tags: ["airport", "signs"], contextEs: "El mostrador de facturación", contextEn: "The check-in counter", keywords: ["facturación"] },
            { es: "Recogida de equipajes", en: "Baggage claim", tier: 2, tags: ["airport", "signs"], keywords: ["equipajes"] },
            { es: "Control de seguridad", en: "Security control", tier: 1, tags: ["airport", "signs"], contextEs: "Pasar el control de seguridad", contextEn: "To go through security", anchor: "'seguridad' = security.", keywords: ["seguridad"] },
            { es: "Aduana", en: "Customs", tier: 1, tags: ["airport", "signs"], contextEs: "Pasar por aduana", contextEn: "To go through customs", keywords: ["aduana"] },
            { es: "el vuelo", en: "the flight", tier: 1, tags: ["airport"], contextEs: "¿A qué hora sale el vuelo?", contextEn: "What time does the flight leave?", keywords: ["vuelo"] },
            { es: "¿Dónde está la puerta B12?", en: "Where is gate B12?", note: "The finding machine meets the departures board.", tier: 1, tags: ["airport","transport"], keywords: ["puerta"] },
            { es: "Mi vuelo sale a las diez", en: "My flight leaves at ten", tier: 1, tags: ["airport","transport"], keywords: ["vuelo","sale"] },
          ]
        },
        {
          id: "s4-hear", topic: "Common phrases you'll hear", title: "What locals say to you",
          reward: "You can now understand what's being said TO you. Eavesdropping unlocked. Use responsibly.",
          primer: { scene: "It's not just you talking now. Rosa rattles something off as she sets your plate down, the shopkeeper next door calls out as you pass, and you catch the tune but not the words. Time to tune your ear the other way.", mission: "Catch what locals say to you, and know what they mean.", guessItem: "¿Todo bien?" },
          items: [
            { es: "Que tenga un buen día", en: "Have a good day", tier: 2, tags: ["social", "politeness"], keywords: ["día"] },
            { es: "¿Le pongo algo más?", en: "Shall I get you anything else?", tier: 2, tags: ["social", "restaurant"], keywords: ["pongo"], note: "Rosa's version of 'anything else': pongo, literally 'shall I put'." },
            { es: "¿Todo bien?", en: "Everything okay?", tier: 2, tags: ["social"], keywords: ["todo"] },
            { es: "Ahora mismo", en: "Right away", tier: 2, tags: ["social"], keywords: ["mismo"] },
            { es: "¿Qué le pongo?", en: "What can I get you?", note: "Counter Spanish. Pongo again: literally 'what shall I put you'.", tier: 2, tags: ["social"], keywords: ["pongo"] },
            { es: "¿Efectivo o tarjeta?", en: "Cash or card?", tier: 2, tags: ["social"], keywords: ["efectivo","tarjeta"] },
            { es: "Son cinco con veinte", en: "That's five twenty", note: "How prices sound out loud: euros 'con' cents.", tier: 2, tags: ["social"], keywords: ["con"] },
            { es: "Que vaya bien", en: "Take care / all the best", note: "The everyday goodbye you'll hear leaving any shop.", tier: 2, tags: ["social"], keywords: ["vaya"] },
          ]
        },
        {
          id: "sp-help", topic: "Problems & emergencies", title: "If something's wrong",
          reward: "The safety net's in place. Now go enjoy Barcelona, you're covered.",
          primer: { scene: "You pat every pocket twice, your wallet's gone. Montse, the farmacéutica on the corner, catches your face and asks if you're okay. Anything truly serious, she says, is 112, and they'll find you someone who speaks English. Everything else starts right here.", mission: "Get help fast, a doctor, the police, or her farmacia.", guessItem: "Me han robado" },
          items: [
            { es: "Me han robado", en: "I've been robbed", tier: 2, tags: ["emergency"], keywords: ["robado"] },
            { es: "No me siento bien", en: "I don't feel well", tier: 2, tags: ["emergency", "health"], keywords: ["siento"] },
            { es: "Llame a una ambulancia", en: "Call an ambulance", note: "Same shape as 'llame a la policía'. 112 reaches both.", tier: 2, tags: ["emergency","health"], keywords: ["ambulancia"] },
            { es: "He perdido mi pasaporte", en: "I've lost my passport", tier: 2, tags: ["emergency"], keywords: ["pasaporte"] },
            { es: "¿Dónde está la farmacia de guardia?", en: "Where's the 24-hour pharmacy?", note: "The flashing green cross. Montse runs the night shift.", tier: 2, tags: ["emergency","health"], keywords: ["guardia"] },
            { es: "¿Hay un hospital cerca?", en: "Is there a hospital nearby?", tier: 2, tags: ["emergency","health"], keywords: ["hospital"] },
            { es: "Es urgente", en: "It's urgent", tier: 2, tags: ["emergency"], keywords: ["urgente"] },
          ]
        }
      ]
    },

    /* ============================ PASS 2 · COMFORT ============================ */
    {
      id: "sp-p2", pass: 2, title: "Getting comfortable", blurb: "Handle the day, order, pay, get around, check in.",
      lessons: [
        {
          id: "sp-order", topic: "Restaurant · Ordering", title: "Order like a regular",
          primer: { scene: "Day two, back at Rosa's, and this time you're early. It's not even lunch and the counter crowd is drinking vermut from the tap, olives speared on toothpicks, patatas bravas making it official. Marina slides you a menu and waits to see what you've learned.", mission: "Order like you've been coming for years: a drink, the steak, how you want it cooked.", guessItem: "¿Qué recomienda?" },
          reward: "Steak temperature, a caña, 'what do you recommend', you order like a regular now.",
          items: [
            { es: "¿Qué recomienda?", en: "What do you recommend?", tier: 2, tags: ["restaurant", "food"], keywords: ["recomienda"], reply: { es: "La paella está muy buena", en: "The paella is very good" } },
            { es: "Para mí, el filete", en: "For me, the steak", latam: "Latin America: 'el bife' or 'la carne'.", tier: 2, tags: ["restaurant", "food"], keywords: ["filete"] },
            { es: "Poco hecho", en: "Rare (steak)", tier: 2, tags: ["restaurant", "food"], contextEs: "El filete, poco hecho", contextEn: "The steak, rare", keywords: ["hecho"] },
            { es: "Al punto", en: "Medium", tier: 2, tags: ["restaurant", "food"], contextEs: "Lo quiero al punto", contextEn: "I'd like it medium", keywords: ["punto"] },
            { es: "Muy hecho", en: "Well done", tier: 2, tags: ["restaurant", "food"], contextEs: "El filete muy hecho", contextEn: "The steak well done", keywords: ["hecho"] },
            { es: "Agua con gas", en: "Sparkling water", tier: 1, tags: ["drink", "restaurant"], contextEs: "Agua con gas, por favor", contextEn: "Sparkling water, please", keywords: ["agua"] },
            { es: "Una caña, por favor", en: "A small draft beer, please", note: "Very Spain. A 'caña' is a small draft beer. Toni, behind the bar at the vermutería, pours these all night.", tier: 2, tags: ["drink"], keywords: ["caña"], variants: ["Ponme una caña"] },
            { es: "Vino tinto", en: "Red wine", tier: 1, tags: ["drink"], contextEs: "Una copa de vino tinto", contextEn: "A glass of red wine", keywords: ["vino", "tinto"] },
            { es: "Para llevar", en: "To go / takeaway", latam: "Also 'para llevar'; Mexico: 'para llevar' too.", tier: 1, tags: ["restaurant", "food"], contextEs: "Es para llevar", contextEn: "It's to take away", keywords: ["llevar"] },
            { es: "Está muy rico", en: "It's delicious", tier: 2, tags: ["food"], keywords: ["rico"], variants: ["Está buenísimo"] },
            { es: "Dos ca\u00f1as y dos copas de vino", en: "Two beers and two glasses of wine", tier: 2, tags: ["restaurant", "drink"], keywords: ["copas"], note: "Counted orders: the number goes first, the drink follows.", narr: "The table wants a round" },
            { es: "Ya est\u00e1, gracias", en: "That's all, thanks", tier: 1, tags: ["restaurant"], keywords: ["ya"], note: "To the person clearing the table: you are done, they can take it.", narr: "Someone reaches for your plate" },
          ]
        },
        {
          /* WAVE 2 - APPROVED 2026-09-06 (writing night #2): the small-talk
             lesson - the highest-leverage authoring gap (unlocks hotel pool/hallway + four
             stranger scenarios). Soy de ___ is meant to become the first PERSONALIZED frame
             (the profile's home as filler) - the intake has no home field yet, so it ships
             literal with variants; flagged. */
          id: "s2-smalltalk", topic: "Social · Small talk", title: "Three sentences with a stranger",
          primer: { scene: "The stool next to you at the counter fills up, and the man raises his glass an inch in your direction. Three sentences is all anyone expects. You have them.", mission: "Say where you are from, clink glasses, and talk about the weather like a local." },
          beat: "Where you are from, the weather, and cheers.",
          items: [
            { es: "Soy de Estados Unidos", en: "I'm from the United States", tier: 2, tags: ["social"], keywords: ["soy"], variants: ["Somos de Estados Unidos"], note: "Say the country; the city comes if they ask. (Personalized frame pending an intake field.)", narr: "He asks where you are from" },
            { es: "\u00bfDe d\u00f3nde es?", en: "Where are you from?", tier: 2, tags: ["social"], keywords: ["d\u00f3nde"], note: "What they ask you. Formal, and the answer is your country." },
            { es: "\u00a1Salud!", en: "Cheers!", tier: 1, tags: ["social", "drink"], keywords: ["salud"], note: "Glasses meet, eyes meet. Both, or it does not count." },
            { es: "Hace calor", en: "It's hot out", tier: 2, tags: ["social", "weather"], keywords: ["calor"], note: "Weather is the safest three sentences in any language." },
            { es: "Hace fr\u00edo", en: "It's cold out", tier: 2, tags: ["social", "weather"], keywords: ["fr\u00edo"] },
            { es: "Est\u00e1 lloviendo", en: "It's raining", tier: 2, tags: ["social", "weather"], keywords: ["lloviendo"] },
            { es: "Claro", en: "Of course", tier: 1, tags: ["social"], keywords: ["claro"], note: "The yes that sounds like you belong. Works for seats, photos, and favors." },
            { es: "\u00bfLe importa si me siento aqu\u00ed?", en: "Do you mind if I sit here?", tier: 2, tags: ["social"], keywords: ["importa"], note: "Also what they ask you on a full bus. The answer is claro." }
          ]
        },
        {
          id: "s2-coffee", topic: "Coffee shop", title: "Coffee shop",
          primer: { scene: "The café by the plaza, morning one. Marina works the machine and hums over the steam, and everyone ahead of you orders the same thing: cortado, cortado, solo. Café con leche after lunch is how they spot the tourists. When your turn comes, you'll know.", mission: "Order your coffee like a local, and survive the cash-only counter.", guessItem: "Un croissant, por favor" },
          reward: "You can order a cortado and survive a 'cash only' barista. Caffeine: secured.",
          items: [
            { es: "Un café con leche, por favor", en: "A coffee with milk, please", tier: 2, tags: ["coffee", "drink"], keywords: ["café", "leche"] },
            { es: "Un cortado, por favor", en: "An espresso with a dash of milk, please", note: "A 'cortado' is espresso 'cut' with a little warm milk, a Spain classic.", tier: 2, tags: ["coffee", "drink"], keywords: ["cortado"] },
            { es: "Un café solo", en: "A black espresso", latam: "Latin America: 'un espresso' / 'un café negro'.", tier: 2, tags: ["coffee", "drink"], keywords: ["café", "solo"] },
            { es: "Un croissant, por favor", en: "A croissant, please", note: "Also spelled 'un cruasán'.", tier: 2, tags: ["coffee", "food"], keywords: ["croissant"] },
            { es: "¿Qué pasteles tienen?", en: "What pastries do you have?", tier: 2, tags: ["coffee", "food"], keywords: ["pasteles"] },
            { es: "¿Para tomar aquí o para llevar?", en: "For here or to take away?", note: "What the barista asks you.", tier: 2, tags: ["coffee"], keywords: ["llevar"], reply: { es: "Para llevar, por favor", en: "To take away, please" } },
            { es: "¿Me puede dar cambio?", en: "Can you give me change?", tier: 2, tags: ["money"], keywords: ["cambio"] },
            { es: "Solo efectivo, el datáfono no funciona", en: "Cash only, the card machine's down", note: "You might hear this, 'datáfono' is the card terminal.", tier: 1, tags: ["money"], keywords: ["efectivo", "datáfono"] }
          ]
        },
        {
          id: "sp-pay", topic: "Restaurant · Paying", title: "Paying & prices",
          primer: { scene: "The plates are empty and Rosa is in no hurry. The bill won't come until you ask, that's the rule here, and when it does, nobody expects twenty percent. Round up, leave the coins, say it right.", mission: "Ask for the bill, pay it, and tip like a local, not like a tourist.", guessItem: "¿Está incluido el servicio?" },
          reward: "Card, cash, tip, a broken datáfono, the nearest cajero, the bill holds no fear.",
          items: [
            { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", tier: 2, tags: ["money"], keywords: ["tarjeta"], variants: ["¿Aceptan tarjeta?"] },
            { es: "¿Aceptan tarjeta?", en: "Do you accept card?", tier: 2, tags: ["money"], keywords: ["tarjeta"], reply: { es: "Sí, sin problema", en: "Yes, no problem" } },
            { es: "El datáfono no funciona", en: "The card machine isn't working", note: "'Datáfono' is the card terminal in Spain.", tier: 2, tags: ["money"], keywords: ["datáfono"] },
            { es: "¿Está incluido el servicio?", en: "Is service included?", note: "Tipping in Spain is small/optional, rounding up is normal.", tier: 2, tags: ["money", "restaurant"], keywords: ["servicio"] },
            { es: "Quédese con el cambio", en: "Keep the change", tier: 2, tags: ["money", "restaurant"], keywords: ["cambio"] },
            { es: "¿Hay un cajero cerca?", en: "Is there an ATM nearby?", note: "Spain: 'cajero' = ATM.", tier: 2, tags: ["money", "directions"], keywords: ["cajero", "cerca"] },
            { es: "una propina", en: "a tip", tier: 1, tags: ["money", "restaurant"], contextEs: "Dejar una propina", contextEn: "To leave a tip", keywords: ["propina"] },
            { es: "¿Puede dividir la cuenta?", en: "Can you split the bill?", tier: 1, tags: ["money","restaurant"], keywords: ["dividir"] },
          ]
        },
        {
          id: "sp-time", topic: "Time & Numbers", title: "Telling time",
          primer: { scene: "Barcelona runs on its own clock. Lunch at three, dinner at ten, the shop closed until later. You already own the when machine; this is where you learn to catch the answers it brings back.", mission: "Ask the time, say the time, and understand 'at eight' when it matters.", guessItem: "¿Qué hora es?" },
          reward: "You can ask what time it opens AND understand the answer. Punctuality: optional in Spain.",
          items: [
            { es: "treinta", en: "thirty", tier: 1, tags: ["numbers", "time"], contextEs: "Treinta minutos", contextEn: "Thirty minutes" },
            { es: "¿Qué hora es?", en: "What time is it?", tier: 2, tags: ["time"], keywords: ["hora"], reply: { es: "Son las dos", en: "It's two o'clock" } },
            { es: "Son las dos", en: "It's two o'clock", tier: 1, tags: ["time"], contextEs: "Son las dos de la tarde", contextEn: "It's two in the afternoon", keywords: ["dos"] },
            { es: "a las ocho", en: "at eight", tier: 1, tags: ["time"], contextEs: "Quedamos a las ocho", contextEn: "Let's meet at eight", keywords: ["ocho"] },
            { es: "Son las dos y media", en: "It's half past two", tier: 1, tags: ["time"], keywords: ["media"] },
            { es: "a las ocho de la noche", en: "at eight in the evening", note: "Dinner in Spain starts this late. Plan on it.", tier: 1, tags: ["time"], keywords: ["noche"] },
            { es: "Está cerrado hasta las cinco", en: "It's closed until five", note: "The shop closed until 'later' from the primer, now with a number.", tier: 1, tags: ["time"], keywords: ["cerrado"] },
            { es: "El desayuno es de ocho a diez", en: "Breakfast is from eight to ten", tier: 1, tags: ["time","food"], keywords: ["desayuno"] },
          ]
        },
        {
          id: "s3-taxi", topic: "Transport · Taxi", title: "Taxi!",
          primer: { scene: "Past customs, and there he is again: Andrés, leaning against a black and yellow cab with its green rooftop light on. Green means free, he says, tapping the roof. He swings your bag into the maletero and asks the only question a taxi ever asks: '¿A dónde va?'", mission: "Tell Andrés where you're going, and manage the ride: stop here, wait a moment.", guessItem: "¿Puede esperar un momento?" },
          reward: "You can tell a driver where to go and when to stop. Backseat fluency achieved.",
          items: [
            { es: "Al aeropuerto, por favor", en: "To the airport, please", tier: 1, tags: ["taxi", "airport"], keywords: ["aeropuerto"] },
            { es: "A esta dirección, por favor", en: "To this address, please", tier: 2, tags: ["taxi", "transport"], keywords: ["dirección"], variants: ["Lléveme a esta dirección"] },
            { es: "¿Cuánto cuesta hasta el centro?", en: "How much to the center?", tier: 2, tags: ["taxi", "money"], keywords: ["cuánto", "centro"], reply: { es: "Unos veinte euros", en: "About twenty euros" } },
            { es: "Pare aquí, por favor", en: "Stop here, please", tier: 2, tags: ["taxi"], keywords: ["pare"], variants: ["Aquí está bien, gracias"] },
            { es: "¿Puede esperar un momento?", en: "Can you wait a moment?", tier: 2, tags: ["taxi"], keywords: ["esperar"] },
            { es: "¿A dónde va?", en: "Where are you going?", note: "What the driver asks you. Andrés, leaning on his cab at El Prat, asks it first.", tier: 1, tags: ["taxi"], keywords: ["dónde"] },
            { es: "Tengo prisa", en: "I'm in a hurry", tier: 2, tags: ["taxi"], keywords: ["prisa"] },
            { es: "el maletero", en: "the trunk (boot)", latam: "Latin America: 'la cajuela' (Mexico) / 'el baúl'.", tier: 1, tags: ["taxi"], contextEs: "¿Puede abrir el maletero?", contextEn: "Can you open the trunk?", keywords: ["maletero"] }
          ]
        },
        {
          id: "s3-metro", requires: { transport: "metro" },
          primer: { scene: "Down the escalator into the tiled hum of the metro. The machine sells a dozen tickets; the one you want is the T-casual, ten rides. Validate on the way in and keep the ticket. The inspectors are real.", mission: "Buy the right card, find the right line, count the stops.", guessItem: "¿Dónde está la estación de metro?" },
          topic: "Transport · Metro", title: "Metro",
          reward: "You can buy a T-casual and not ride the wrong line. Barcelona underground: conquered.",
          items: [
            { es: "¿Dónde está la estación de metro?", en: "Where's the metro station?", tier: 1, tags: ["metro", "transport", "directions"], keywords: ["dónde", "metro"] },
            { es: "una T-casual", en: "a 10-trip travel card", note: "Barcelona's pay-per-ride metro/bus card.", tier: 1, tags: ["metro", "transport"], contextEs: "Una T-casual, por favor", contextEn: "A T-casual, please", keywords: ["casual"] },
            { es: "¿Qué línea va a...?", en: "Which line goes to...?", tier: 2, tags: ["metro", "transport"], keywords: ["línea"] },
            { es: "¿Tengo que hacer transbordo?", en: "Do I have to change lines?", note: "'Transbordo' = changing lines.", tier: 2, tags: ["metro", "transport"], keywords: ["transbordo"] },
            { es: "¿Cuántas paradas faltan?", en: "How many stops are left?", tier: 2, tags: ["metro", "transport"], keywords: ["paradas"] },
            { es: "el andén", en: "the platform", tier: 1, tags: ["metro", "transport"], contextEs: "El tren llega al andén", contextEn: "The train arrives at the platform", keywords: ["andén"] },
            { es: "la salida", en: "the exit", cat: "Catalan sign: 'Sortida'.", tier: 1, tags: ["metro", "signs"], contextEs: "¿Dónde está la salida?", contextEn: "Where's the exit?", keywords: ["salida"] },
            { es: "¿Es esta la línea dos?", en: "Is this line two?", tier: 1, tags: ["metro","transport"], keywords: ["línea"] },
            { es: "El metro cierra a las doce", en: "The metro closes at twelve", tier: 1, tags: ["metro","transport"], keywords: ["cierra","metro"] },
          ]
        },
        {
          id: "s3-train", requires: { transport: "train" },
          primer: { scene: "Sants station, morning light through the glass, the departure board flipping like a card trick. The AVE to Madrid does six hundred kilometers before lunch. First you have to find your platform.", mission: "Read the board, find your platform, claim your seat.", guessItem: "un billete a Madrid" },
          topic: "Transport · Train", title: "Trains",
          reward: "Platforms, seats, delays, you can ride the AVE like a commuter.",
          items: [
            { es: "¿De qué andén sale el tren?", en: "Which platform does the train leave from?", tier: 2, tags: ["train", "transport"], keywords: ["andén", "tren"] },
            { es: "un billete a Madrid", en: "a ticket to Madrid", latam: "Latin America: 'un boleto'.", tier: 1, tags: ["train", "transport"], contextEs: "Un billete a Madrid, por favor", contextEn: "A ticket to Madrid, please", keywords: ["billete"] },
            { es: "¿Este asiento está libre?", en: "Is this seat free?", tier: 2, tags: ["train"], keywords: ["asiento"] },
            { es: "el AVE", en: "the high-speed train", note: "Spain's high-speed rail.", tier: 1, tags: ["train", "transport"], contextEs: "El AVE a Madrid", contextEn: "The high-speed train to Madrid", keywords: ["ave"] },
            { es: "¿El tren va con retraso?", en: "Is the train delayed?", tier: 2, tags: ["train"], keywords: ["retraso", "tren"] },
            { es: "ida y vuelta", en: "round trip", tier: 2, tags: ["train", "transport"], contextEs: "Un billete de ida y vuelta", contextEn: "A round-trip ticket", keywords: ["vuelta"] },
            { es: "¿Dónde valido el billete?", en: "Where do I validate the ticket?", tier: 2, tags: ["train"], keywords: ["valido", "billete"] },
            { es: "El tren con destino a Madrid", en: "The train bound for Madrid", note: "Announcement Spanish. 'Con destino a' = bound for.", tier: 2, tags: ["train","transport"], keywords: ["destino"] },
          ]
        },
        {
          id: "s3-bus", requires: { transport: "bus" },
          primer: { scene: "The bus shudders to the curb with a hiss, and the destination scroll means nothing to you yet. The driver waits. Everyone behind you waits too.", mission: "Flag the right bus, pay, and get off where you meant to.", guessItem: "el conductor" },
          topic: "Transport · Bus", title: "Buses",
          reward: "You can flag the right bus and get off at the right stop. No more mystery tours.",
          items: [
            { es: "¿Este autobús va al centro?", en: "Does this bus go downtown?", note: "Spain: 'autobús' / 'el bus'.", tier: 2, tags: ["bus", "transport"], keywords: ["autobús", "centro"] },
            { es: "¿Dónde está la parada?", en: "Where's the bus stop?", tier: 2, tags: ["bus", "directions"], keywords: ["parada"] },
            { es: "¿Cuánto cuesta el billete?", en: "How much is the ticket?", tier: 2, tags: ["bus", "money"], keywords: ["billete"], reply: { es: "Son dos euros con veinte", en: "It's two euros twenty" } },
            { es: "¿Me avisa cuando lleguemos?", en: "Will you let me know when we arrive?", tier: 2, tags: ["bus"], keywords: ["avisa"] },
            { es: "¿Para en...?", en: "Does it stop at...?", tier: 2, tags: ["bus"], contextEs: "¿Para en la playa?", contextEn: "Does it stop at the beach?" },
            { es: "el conductor", en: "the driver", tier: 1, tags: ["bus", "transport"], contextEs: "Pregúntele al conductor", contextEn: "Ask the driver", keywords: ["conductor"] },
            { es: "La próxima parada, por favor", en: "The next stop, please", tier: 1, tags: ["bus","transport"], keywords: ["próxima","parada"] },
            { es: "¿Cada cuánto pasa el bus?", en: "How often does the bus come?", tier: 1, tags: ["bus","transport"], keywords: ["cada","pasa"] },
          ]
        },
        {
          id: "s3-ferry", requires: { transport: "ferry" },
          primer: { scene: "Salt air at the port, gulls working the crowd, a ferry horn somewhere behind the terminal. The board lists three boats leaving within the hour. One of them is yours.", mission: "Buy the crossing, find your dock, board the right boat.", guessItem: "¿Está incluido el equipaje?" },
          topic: "Transport · Ferry", title: "Ferries & boats",
          reward: "Docks, crossings, round-trips, you can board a boat without getting on the wrong one.",
          items: [
            { es: "¿Dónde se compran los billetes del ferry?", en: "Where do you buy ferry tickets?", tier: 2, tags: ["ferry", "transport"], keywords: ["billetes", "ferry"], chunks: [["¿Dónde se compran", "where do you buy", "new"], ["los billetes del ferry?", "the ferry tickets"]] },
            { es: "¿A qué hora sale el próximo ferry?", en: "What time does the next ferry leave?", tier: 2, tags: ["ferry", "time"], keywords: ["ferry", "hora"], chunks: [["¿A qué hora sale", "what time does it leave"], ["el próximo ferry?", "the next ferry", "new"]] },
            { es: "¿Cuánto dura la travesía?", en: "How long is the crossing?", tier: 2, tags: ["ferry", "transport"], keywords: ["travesía"] },
            { es: "¿Desde qué muelle sale?", en: "Which dock does it leave from?", tier: 2, tags: ["ferry"], keywords: ["muelle"] },
            { es: "un billete de ida y vuelta", en: "a return (round-trip) ticket", tier: 2, tags: ["ferry", "transport"], keywords: ["billete"] },
            { es: "¿Está incluido el equipaje?", en: "Is luggage included?", tier: 2, tags: ["ferry"], keywords: ["equipaje"] },
            { es: "Se mueve mucho", en: "It's rough / it moves a lot", tier: 2, tags: ["ferry"], keywords: ["mueve"] }
          ]
        },
        {
          id: "s4-checkin", topic: "Hotel", title: "Checking in",
          primer: { scene: "The lobby is cool and marble quiet after the street. Carmen at the front desk looks up with the practiced smile of someone who has seen every kind of tired. You have a reservation. Somewhere.", mission: "Check in, get the wifi and the key, and leave your bags.", guessItem: "¿Tienen wifi?" },
          reward: "Check-in, breakfast, wifi, the key: you run the whole front desk.",
          items: [
            { es: "Tengo una reserva", en: "I have a reservation", note: "Spain: 'reserva'. (Latin America: 'reservación'.)", tier: 2, tags: ["hotel", "lodging"], keywords: ["reserva"] },
            { es: "a nombre de...", en: "under the name of...", tier: 2, tags: ["hotel", "lodging"], contextEs: "A nombre de García", contextEn: "Under the name of García", keywords: ["nombre"] },
            { es: "una habitación doble", en: "a double room", tier: 2, tags: ["hotel", "lodging"], keywords: ["habitación"], variants: ["una doble"] },
            { es: "¿A qué hora es la salida?", en: "What time is checkout?", tier: 2, tags: ["hotel", "time"], keywords: ["hora", "salida"], reply: { es: "A las doce del mediodía", en: "At noon" } },
            { es: "¿El desayuno está incluido?", en: "Is breakfast included?", tier: 2, tags: ["hotel", "food"], keywords: ["desayuno"] },
            { es: "¿Tienen wifi?", en: "Do you have wifi?", tier: 1, tags: ["hotel", "lodging"], contextEs: "¿Tienen wifi en la habitación?", contextEn: "Is there wifi in the room?", keywords: ["wifi"] },
            { es: "¿Puedo dejar las maletas?", en: "Can I leave my bags?", tier: 2, tags: ["hotel", "lodging"], keywords: ["maletas"] },
            { es: "la llave", en: "the key", tier: 1, tags: ["hotel", "lodging"], contextEs: "¿Me da la llave?", contextEn: "Can I have the key?", keywords: ["llave"] }
          ]
        },
        {
          id: "s4-room", topic: "Hotel", title: "Your room",
          primer: { scene: "Carmen slides the key across the desk, and the room upstairs becomes yours: the AC that hums too loud, the towel that never arrived, the pillow situation. Whatever the room does next, you have the words for it.", mission: "Run your room: ask for what's missing, report what's broken, thank the person who fixes it.", guessItem: "El aire acondicionado no funciona" },
          reward: "Towels, pillows, the stubborn AC: you run your room.",
          items: [
            { es: "¿Puede limpiar la habitación?", en: "Can you clean the room?", tier: 2, tags: ["hotel", "lodging"], keywords: ["limpiar", "habitación"] },
            { es: "Necesito más toallas", en: "I need more towels", tier: 2, tags: ["hotel", "lodging"], keywords: ["toallas"] },
            { es: "¿Puede traer otra almohada?", en: "Can you bring another pillow?", tier: 2, tags: ["hotel", "lodging"], keywords: ["almohada"] },
            { es: "No molestar", en: "Do not disturb", tier: 1, tags: ["hotel", "signs"], contextEs: "El cartel de 'no molestar'", contextEn: "The 'do not disturb' sign", keywords: ["molestar"] },
            { es: "El aire acondicionado no funciona", en: "The AC isn't working", tier: 2, tags: ["hotel", "lodging"], keywords: ["aire"] },
            { es: "el papel higiénico", en: "toilet paper", note: "Spain: 'papel higiénico'.", tier: 1, tags: ["hotel", "bathroom"], contextEs: "No hay papel higiénico", contextEn: "There's no toilet paper", keywords: ["papel"] },
            { es: "jabón", en: "soap", tier: 1, tags: ["hotel", "bathroom"], contextEs: "No hay jabón", contextEn: "There's no soap", keywords: ["jabón"] },
            { es: "Muchas gracias por todo", en: "Thank you very much for everything", note: "Cleaning staff appreciate it, and a small tip.", tier: 2, tags: ["politeness"], keywords: ["por todo"] },
            { es: "La ducha no funciona", en: "The shower isn't working", tier: 2, tags: ["hotel","lodging"], keywords: ["ducha"] },
            { es: "Vuelva m\u00e1s tarde, por favor", en: "Come back later, please", tier: 2, tags: ["hotel"], keywords: ["vuelva"], variants: ["Vuelva a las cinco, por favor"], note: "Housekeeping at the door, or the transfer that came too early: one phrase, both doors.", narr: "A knock, and it is not even nine" },
          ]
        },
        {
          id: "s4-airbnb", requires: { lodging: "airbnb" },
          primer: { scene: "The building has no lobby, just a blue door and a lockbox. Your host Eva texts in bursts: the code, a smiley, 'any problem, message me'. The code doesn't work.", mission: "Get the keys, the wifi, the hot water, and Eva on your side.", guessItem: "¿Cuál es la contraseña del wifi?" },
          topic: "Airbnb / apartment", title: "Your Airbnb",
          reward: "Keys, wifi, trash day, the lockbox that won't open, you can handle a host like a pro.",
          items: [
            { es: "¿Dónde recojo las llaves?", en: "Where do I pick up the keys?", tier: 2, tags: ["lodging"], keywords: ["llaves"] },
            { es: "¿Cuál es la contraseña del wifi?", en: "What's the wifi password?", tier: 2, tags: ["lodging"], keywords: ["contraseña", "wifi"] },
            { es: "¿Cómo funciona la calefacción?", en: "How does the heating work?", tier: 2, tags: ["lodging"], keywords: ["calefacción"] },
            { es: "¿Dónde se tira la basura?", en: "Where do I take out the trash?", tier: 2, tags: ["lodging"], keywords: ["basura"] },
            { es: "La caja de seguridad no abre", en: "The lockbox won't open", tier: 3, tags: ["lodging"], keywords: ["caja", "abre"] },
            { es: "No hay agua caliente", en: "There's no hot water", tier: 2, tags: ["lodging"], keywords: ["agua", "caliente"] },
            { es: "¿A qué hora tengo que salir?", en: "What time do I have to check out?", tier: 2, tags: ["lodging", "time"], keywords: ["hora", "salir"] },
            { es: "¿Me puede dar la dirección exacta?", en: "Can you give me the exact address?", tier: 2, tags: ["lodging", "directions"], keywords: ["dirección"] }
          ]
        },
        {
          id: "s4-landmarks", topic: "Landmarks", title: "Sightseeing",
          primer: { scene: "There it is, the way the directions promised: the towers find you first. So does the queue, wrapped halfway around the block. The locals booked online days ago and walk right past it.", mission: "Get your tickets, skip what can be skipped, and ask before you photograph.", guessItem: "¿Se pueden hacer fotos?" },
          reward: "Two tickets to the Sagrada Família, please, and you said it in Spanish. Gaudí is proud.",
          items: [
            { es: "¿A qué hora abre la Sagrada Família?", en: "What time does the Sagrada Família open?", tier: 2, tags: ["sights", "time"], keywords: ["hora", "abre"], chunks: [["¿A qué hora abre", "what time does it open", "new"], ["la Sagrada Família?", "the Sagrada Família"]] },
            { es: "dos entradas, por favor", en: "two tickets, please", tier: 2, tags: ["sights"], keywords: ["entradas"] },
            { es: "¿Hay que reservar?", en: "Do you have to book in advance?", tier: 2, tags: ["sights"], keywords: ["reservar"] },
            { es: "¿Dónde está la taquilla?", en: "Where is the ticket office?", note: "'Taquilla' = ticket window.", tier: 2, tags: ["sights", "directions"], keywords: ["taquilla"] },
            { es: "¿Se pueden hacer fotos?", en: "Can you take photos?", tier: 2, tags: ["sights"], keywords: ["fotos"] },
            { es: "la cola", en: "the queue / line", note: "Spain: 'la cola' = the line/queue.", tier: 1, tags: ["sights"], contextEs: "Hay que hacer cola", contextEn: "You have to wait in line", keywords: ["cola"] },
            { es: "el casco antiguo", en: "the old town", tier: 2, tags: ["sights", "directions"], keywords: ["casco"] },
            { es: "¿Está abierto los domingos?", en: "Is it open on Sundays?", tier: 2, tags: ["sights", "time"], keywords: ["abierto", "domingos"] }
          ]
        },
        {
          id: "s3-plane", bonus: true, topic: "Transport · On the plane", title: "On the plane",
          primer: { scene: "Wheels up out of El Prat, or maybe this is how the trip begins. Either way the cart is rattling down the aisle toward you, and the attendant is asking the same two questions she has asked forty rows in a row.", mission: "Run the drinks cart: the meal, the drink, the blanket.", guessItem: "¿Pollo o pasta?" },
          reward: "Chicken or pasta, juice or wine, you can now run the whole drinks cart in Spanish.",
          items: [
            { es: "¿Pollo o pasta?", en: "Chicken or pasta?", note: "What the flight attendant asks you.", tier: 2, tags: ["plane", "food"], keywords: ["pollo", "pasta"] },
            { es: "Pollo, por favor", en: "Chicken, please", tier: 1, tags: ["plane", "food"], contextEs: "Pollo, por favor, gracias", contextEn: "Chicken, please, thank you", keywords: ["pollo"] },
            { es: "Pasta, por favor", en: "Pasta, please", tier: 1, tags: ["plane", "food"], contextEs: "Pasta, por favor", contextEn: "Pasta, please", keywords: ["pasta"] },
            { es: "¿Para beber?", en: "Anything to drink?", note: "What they ask you.", tier: 2, tags: ["plane", "drink"], keywords: ["beber"], reply: { es: "Un zumo, por favor", en: "A juice, please" } },
            { es: "Un zumo de naranja", en: "An orange juice", latam: "Latin America: 'un jugo de naranja'.", tier: 2, tags: ["drink"], keywords: ["zumo"] },
            { es: "Una copa de vino tinto", en: "A glass of red wine", tier: 2, tags: ["drink"], keywords: ["vino", "tinto"] },
            { es: "Un café, por favor", en: "A coffee, please", tier: 1, tags: ["plane", "drink"], contextEs: "Un café con leche, por favor", contextEn: "A coffee with milk, please", keywords: ["café"] },
            { es: "¿Me puede dar una manta?", en: "Can I have a blanket?", tier: 2, tags: ["plane"], keywords: ["manta"] }
          ]
        }
      ]
    },

    /* ============================ PASS 3 · FLUENT ============================ */
    {
      id: "sp-p3", pass: 3, title: "Like a local", blurb: "The trip you'd have if you spoke Spanish.",
      lessons: [
        {
          id: "s5-real", topic: "Advanced · Real situations", title: "Real conversations",
          primer: { scene: "No more single lines. From here the conversations run whole: Rosa asks, you answer, she answers back, and nobody slows down for you. You've been ready longer than you think.", mission: "Hold your end of a real exchange, question to answer to reply.", guessItem: "¿Podría recomendarme un plato típico de aquí?" },
          reward: "Look at you, full sentences now. People might mistake you for someone who lives here.",
          items: [
            { es: "¿Podría recomendarme un plato típico de aquí?", en: "Could you recommend a typical local dish?", tier: 3, tags: ["restaurant", "food"], difficulty: 4, keywords: ["plato", "típico"], chunks: [["¿Podría recomendarme", "could you recommend me", "new"], ["un plato típico de aquí?", "a typical local dish"]] },
            { es: "Disculpe, creo que hay un error en la cuenta", en: "Excuse me, I think there's a mistake on the bill", tier: 3, tags: ["restaurant", "money"], difficulty: 4, keywords: ["error", "cuenta"], chunks: [["Disculpe", "excuse me"], ["creo que hay", "I think there's", "new"], ["un error", "a mistake"], ["en la cuenta", "on the bill"]] },
            { es: "¿A qué hora cierra la cocina?", en: "What time does the kitchen close?", tier: 3, tags: ["restaurant", "time"], difficulty: 3, keywords: ["hora", "cocina"] },
            { es: "Estamos buscando un sitio para cenar cerca de aquí", en: "We're looking for somewhere to have dinner near here", tier: 3, tags: ["restaurant", "directions"], difficulty: 4, keywords: ["buscando", "cenar", "cerca"], chunks: [["Estamos buscando", "we're looking for"], ["un sitio para cenar", "a place to have dinner", "new"], ["cerca de aquí", "near here"]] },
            { es: "Perdone, ¿este tren va al centro?", en: "Excuse me, does this train go to the center?", tier: 3, tags: ["train", "transport"], difficulty: 3, keywords: ["tren", "centro"] },
            { es: "¿Sería posible cambiar de habitación?", en: "Would it be possible to change rooms?", tier: 3, tags: ["hotel", "lodging"], difficulty: 4, keywords: ["cambiar", "habitación"] },
            { es: "¿Nos puede sacar una foto?", en: "Can you take a photo of us?", tier: 3, tags: ["social"], difficulty: 3, keywords: ["sacar","foto"] },
            { es: "¿Me pone otra, cuando pueda?", en: "Another one, when you get a chance?", note: "Regulars add 'cuando pueda'. It softens the ask.", tier: 3, tags: ["restaurant","social"], difficulty: 3, keywords: ["otra","pueda"] },
          ]
        },
        {
          id: "s5-fix", topic: "Advanced · When things go wrong", title: "Complaints & mix-ups",
          primer: { scene: "The order comes out wrong at a place that isn't Rosa's. The bill has a mystery line. The room key opens nothing. Tonight you talk your way out of all three, in Spanish.", mission: "Fix what went wrong: flag it, explain it, settle it.", guessItem: "¿Puede llamar a un médico, por favor?" },
          reward: "Lost, overcharged, double-booked, you can talk your way out of it. Travel boss mode.",
          items: [
            { es: "Reservé una habitación pero no aparece", en: "I booked a room but it's not showing up", tier: 3, tags: ["hotel", "lodging"], difficulty: 4, keywords: ["reservé", "aparece"] },
            { es: "Creo que me he perdido, ¿me puede ayudar?", en: "I think I'm lost, can you help me?", tier: 3, tags: ["directions", "emergency"], difficulty: 3, keywords: ["perdido", "ayudar"], chunks: [["Creo que me he perdido", "I think I'm lost", "new"], ["¿me puede ayudar?", "can you help me?"]] },
            { es: "Se me ha olvidado la cartera en el taxi", en: "I left my wallet in the taxi", tier: 3, tags: ["taxi", "emergency"], difficulty: 4, keywords: ["cartera", "taxi"], chunks: [["Se me ha olvidado", "I've left", "new"], ["la cartera", "my wallet"], ["en el taxi", "in the taxi"]] },
            { es: "¿Puede llamar a un médico, por favor?", en: "Can you call a doctor, please?", tier: 3, tags: ["emergency", "health"], difficulty: 3, keywords: ["llamar", "médico"], chunks: [["¿Puede llamar a un médico,", "can you call a doctor", "new"], ["por favor?", "please"]] },
            { es: "Esto no es lo que he pedido", en: "This isn't what I ordered", tier: 2, tags: ["restaurant"], keywords: ["pedido"], chunks: [["Esto no es", "this isn't"], ["lo que he pedido", "what I ordered", "new"]] },
            { es: "¿Dónde está la comisaría más cercana?", en: "Where's the nearest police station?", note: "Spain: 'comisaría' = police station.", tier: 3, tags: ["emergency", "directions"], difficulty: 4, keywords: ["comisaría", "cercana"] },
            { es: "Me han cobrado de más", en: "They've overcharged me", tier: 3, tags: ["money","restaurant"], difficulty: 3, keywords: ["cobrado"] },
            { es: "¿Puede revisar la reserva?", en: "Can you check the reservation?", tier: 3, tags: ["hotel","lodging"], difficulty: 3, keywords: ["revisar"] },
          ]
        },
        {
          id: "sp-chain-dinner", topic: "Advanced · Boss", title: "Dinner at Rosa's",
          primer: { scene: "Friday night at the tasca and you don't wait to be seated. You catch Rosa's eye across the room; she waves you to the corner table like she's been holding it all week. A plate lands at the next table and someone says que aproveche. Tonight you run the whole dinner, greeting to bill, without a word of English.", mission: "Run the full dinner: greet, order, handle the hiccup, pay, say goodnight." },
          reward: "Greeting to bill, you ran a whole dinner at the tasca without switching to English. That's the trip, rehearsed.",
          cultureNote: "In a tasca you don't wait to be seated formally, you catch Rosa's eye and she waves you to a table. And when your plate lands, 'que aproveche' is the local 'enjoy', say it back to the next table over.",
          items: [],
          chain: {
            title: "Dinner at Rosa's",
            turns: [
              { npc: { es: "¡Buenas noches! ¿Mesa para cuántos?", en: "Good evening! Table for how many?" } },
              { user: "Una mesa para dos, por favor" },
              { npc: { es: "Perfecto, sentaos aquí. Enseguida os traigo la carta.", en: "Perfect, sit here. I'll bring the menu right over." } },
              { user: "La carta, por favor" },
              { npc: { es: "Aquí tenéis. Hoy el pulpo está espectacular.", en: "Here you go. The octopus is spectacular today." } },
              { user: "¿Qué recomienda?" },
              { npc: { es: "El filete a la brasa, sin duda.", en: "The grilled steak, no question." } },
              { user: "Para mí, el filete" },
              { npc: { es: "Muy bien. ¿Y para beber?", en: "Very good. And to drink?" } },
              { user: "Una caña, por favor" },
              { npc: { es: "Marchando. Que aproveche.", en: "Coming right up. Enjoy your meal." } },
              { user: "La cuenta, por favor" },
              { npc: { es: "Enseguida. Son treinta euros.", en: "Right away. That's thirty euros." } },
              { user: "¿Aceptan tarjeta?" },
              { npc: { es: "Claro que sí. ¡Buenas noches!", en: "Of course. Good night!" } }
            ]
          }
        },
        {
          id: "sp-chain-lastnight", topic: "Advanced · Capstone", title: "Your last night",
          primer: { scene: "Last night in Barcelona. Andrés drops you near Plaça Reial and your feet carry you back to Rosa's tasca, one more time. Somewhere between the vermut and the bill, someone will wish you buen viaje, and you'll know what to say back.", mission: "One last evening, the whole trip in one sitting: arrive, order, the mix-up, pay, and the goodbye that means until next time.", guessItem: "Gracias, hasta la próxima" },
          reward: "That was the whole trip in one evening, greeting, ordering, an allergy, a mix-up, paying, goodbyes. You didn't switch to English once. You're ready for Barcelona.",
          cultureNote: "When someone says 'buen viaje,' the warm reply is 'gracias, hasta la próxima', 'until next time', even if you both know it may be a while. In Catalonia you'll also hear 'adéu' for goodbye; 'adéu-siau' is the fond, old-fashioned version.",
          items: [
            { es: "Gracias, hasta la próxima", en: "Thanks, until next time", note: "The warm reply to 'buen viaje'. It means you're coming back.", tier: 3, tags: ["politeness", "social"], keywords: ["próxima"] }
          ],
          chain: {
            title: "Your last night",
            turns: [
              { npc: { es: "¡Buenas noches! Tu última noche, ¿verdad? Pasa, pasa.", en: "Good evening! Your last night, right? Come in, come in." } },
              { user: "Buenas noches" },
              { npc: { es: "Siéntate. ¿Qué te pongo esta vez?", en: "Sit down. What can I get you this time?" } },
              { user: "¿Qué recomienda?" },
              { npc: { es: "Las gambas al ajillo, para despedirte bien.", en: "The garlic prawns, a proper goodbye." } },
              { user: "Soy alérgico al marisco" },
              { npc: { es: "¡Ay, es verdad! Perdona. Entonces el filete. ¿Y de beber?", en: "Oh, that's right! Sorry. The steak, then. And to drink?" } },
              { user: "Una caña, por favor" },
              { npc: { es: "Marchando.", en: "Coming right up." } },
              { npc: { es: "…Aquí tienes tu plato.", en: "…Here's your dish." } },
              { user: "Esto no es lo que he pedido" },
              { npc: { es: "¡Uy! Perdona, ahora mismo te lo cambio.", en: "Oops! Sorry, I'll change it right now." } },
              { user: "La cuenta, por favor" },
              { npc: { es: "Claro. Son veinticinco euros.", en: "Of course. That's twenty-five euros." } },
              { user: "¿Aceptan tarjeta?" },
              { npc: { es: "Por supuesto. Gracias por venir todos estos días.", en: "Of course. Thank you for coming all these days." } },
              { user: "Muchas gracias por todo" },
              { npc: { es: "Que te vaya muy bien. ¡Buen viaje!", en: "Take good care. Have a good trip!" } },
              { user: "Gracias, hasta la próxima" },
              { narr: "On your way home, Toni waves you over to the vermutería, one last vermut, on the house." },
              { npc: { es: "¡Campeón! La última, invita la casa.", en: "Champ! The last one's on the house." } },
              { user: "Está muy rico" },
              { npc: { es: "¡Salud! Vuelve pronto a Barcelona.", en: "Cheers! Come back to Barcelona soon." } }
            ]
          }
        }
      ]
    }
  ]
  ,
  /* THE SCENES (learning constitution first build; template data only - the engine composes
     which due items ride which slots, never inventing Spanish). Stanzas are the POC's,
     verbatim (scene-poc.html r15, stamped). accepts = the slot's type: frame | keywords | tags. */
  /* GLUE GLOSS (function-word ruling 2026-09-08: name once, let it work). One-line job
     descriptions for the words no lesson teaches; surfaced on demand by the tap-gloss (ships
     with the ask-grammar ruling). CODE DRAFTS - chat voice-passes before they render. */
  /* ===== THE CHAPTER FLOW (Tom's rulings 2026-09-16/17 + chat's pass 2026-09-17; STAGED "chapter-flow") =====
     Chapter 1 (engine stage 0) is THE WORDS: a word or two you say, hear, or read and get by with, each met
     inside ONE two-to-four-word context built from this session's cards plus prior sessions; only the target
     word is under test; glue (o, un/una, item articles, de) rides by tap, never an item. An entry whose `es`
     matches an existing pack phrase REUSES that item (its notes, variants, SRS history) with the context
     below; `hear` / `read` mark the emphasis a session's inside will get later; `profile` keys a word to the
     learner's intake. Pure data: the deck builder arranges it. */
  flow: {
    /* HOW A NUMBER IS SAID (chat 11/23): the joins and the fused forms the price and hour sessions speak. Fused forms are met by ear only, never on a card. */
    numberSpeech: { join: " y ", cents: " con ", hundred: "ciento", euros: "euros",
      fused: { 16: "dieciséis", 17: "diecisiete", 18: "dieciocho", 19: "diecinueve", 22: "veintidós", 23: "veintitrés", 24: "veinticuatro", 25: "veinticinco", 26: "veintiséis", 27: "veintisiete", 28: "veintiocho", 29: "veintinueve" },
      hourOne: "a la una", hourAt: "a las ", half: " y media" },
    chapters: ["The words that get you by", "The sentences that get things done", "Sentences by place", "Conversations"],   /* chapter 2's name: Tom 10/28; chapter 3 and 4 names wait for their own redraw */   // chapter 1's name and line: Tom, 2026-09-21
    blurbs: ["Simple words that maximize every day of your trip.", "The primary ways to ask for what you need, built on the words you learned in chapter 1.", "", ""],   // chapters 3 and 4: their 9/25 blurbs came down (chat 11/20e A1; the framework of 11/21 renames both, working titles only)    // the line under a chapter heading and on its door (chat, C0, 9/25)
    upcoming: [{ title: "The sentences that make it yours", blurb: "How you want it, a simple question, and a little courtesy. Where your personality comes through." }],   /* chapter 3, not built (Tom 12/20: "I also want to include the chapter 3 description because I plan on building that, we can just update that later"). The name is the framework's working title (11/21); the line is CODE'S DRAFT from Tom's words, chat's pass owed. Read only by the intake's chapters page. */
    rooms: ["room-asking-1", "room-finding-1", "room-finding-2", "room-asking-2"],
    rehome: { "sp0-first-words": "s1-rescue", "sp0-numbers": "sp-cash", "sp0-wrong": "sp-help" },
    rehomeItems: { "Pase, pase": "s4-hear", "\u00bfEst\u00e1 todo bien?": "s4-hear" },
    /* CASING (Tom 9/20): a session is all one case. Sessions of whole turns (First words, Words you'll hear) and signs as printed are
       capitalized; vocabulary sessions are lowercase in both languages. ONE CASE PER SESSION, no exceptions: where the kinds meet the majority wins
       (Bathroom words is four signs and one said word, so El baño is capitalized). The context sentences keep normal sentence case. */
    /* THE LINE (chat's ruling 2026-09-24, Tom-passed): a chapter-1 word session carries ONE line, what's in it and what it does for
       you, serving the lesson row and the session door every time. No narrative primer in chapter 1 (narrative escalates by chapter:
       line → the forge line → a setting line → the door verse). `lines` = one per half when the session splits; `lineProfile` = the
       line when the intake adds words. */
    words: [
      { id: "sp0-first-words-1", topic: "Core basics", title: "First words · 1", line: "The seven words you will say a hundred times a day.", items: [
        { es: "Hola", en: "Hello", wrong: "Goodbye", tags: ["greetings"], contextEs: "Hola, buenos días.", contextEn: "Hi, good morning." },
        { es: "Buenos días", en: "Good morning", tags: ["greetings"], contextEs: "Buenos días, por favor.", contextEn: "Good morning, please." },
        { es: "Buenas tardes", en: "Good afternoon", tags: ["greetings"], contextEs: "Hola, buenas tardes.", contextEn: "Hi, good afternoon." },
        { es: "Buenas noches", en: "Good evening / night", wrong: "Good morning", tags: ["greetings"], contextEs: "Hola, buenas noches.", contextEn: "Hi, good evening." },
        { es: "Por favor", en: "Please", tags: ["politeness"], contextEs: "Por favor.", contextEn: "Please." },
        { es: "Gracias", en: "Thank you", tags: ["politeness"], contextEs: "Por favor. Gracias.", contextEn: "Please. Thanks." },
        { es: "De nada", en: "You're welcome", tags: ["politeness"], contextEs: "Gracias. De nada.", contextEn: "Thanks. You're welcome." } ] },
      { id: "sp0-first-words-2", topic: "Core basics", title: "First words · 2", line: "Yes, no, okay, and the kind way out of any conversation.", items: [
        { es: "Perdón", en: "Excuse me / Sorry", wrong: "Thank you", tags: ["politeness"], contextEs: "Perdón, por favor.", contextEn: "Excuse me, please." },
        { es: "Sí", en: "Yes", tags: ["basics"], contextEs: "Sí, por favor.", contextEn: "Yes, please." },
        { es: "No", en: "No", wrong: "Yes", tags: ["basics"], contextEs: "No, gracias.", contextEn: "No, thanks." },
        { es: "Vale", en: "Okay", wrong: "Sorry", tags: ["basics"], contextEs: "Vale, gracias.", contextEn: "Okay, thanks." },
        { es: "Adiós", en: "Goodbye", until: "ch1-three-words", tags: ["greetings"], contextEs: "Adiós, buenas noches.", contextEn: "Bye, good night." },   // leaves when the three words ship: Hasta luego carries goodbye in Spain (chat 10/3)
        { es: "Muy bien", en: "Very well", wrong: "Not well", staged: "ch1-three-words", tags: ["basics"], contextEs: "Muy bien, gracias.", contextEn: "Very well, thanks.", note: "The one answer to ¿qué tal?, ¿todo bien?, and \"how was it\"." },
        { es: "Hasta luego", en: "See you later", wrong: "See you tomorrow", tags: ["greetings"], contextEs: "Vale, hasta luego.", contextEn: "Okay, see you later." },
        { es: "No entiendo", en: "I don't understand", wrong: "I don't know", staged: "ch1-three-words", tags: ["communication"], contextEs: "No entiendo. ¿Inglés?", contextEn: "I don't understand. English?", note: "Say it before ¿Inglés?. It is honest, and it slows people down." },   // the eighth item: the honesty pair (chat 10/3)
        { es: "¿Inglés?", en: "English?", wrong: "Spanish?", tags: ["communication"], contextEs: "Perdón, ¿inglés?", contextEn: "Excuse me, English?" } ] },
      /* SOUNDS YOU'LL SAY (STAGED "sounds-1", Tom 10/6; mocks dev/sounds-session-options*.html): nine key sounds of Spain's Spanish, each on a
         carrier word (es) with the sound's letters in gold; the carriers are not taught and never enter review (noDerivedDone, no SRS items).
         rule = the card's subtitle; say / wrong = the card's two-choice confirm; part / decoy = the wall's tiles (the gold letters with the
         vowel after them, and the English reader's mistake). ipa = the standard Castilian transcription each say line is derived from (the
         distinción: c before e/i and z as [\u03b8]; j and g before e/i as [x]; ye\u00edsmo for ll; b and v as one sound; the tap [\u027e] against the
         trill [r]); the app's own es-ES voice says every word, and the say line only reads it for an English eye. All lines are Code's drafts. */
      { id: "w-sounds", staged: "sounds-1", sounds: true, speaking: true, noSplit: true, noDerivedDone: true, topic: "Core sounds", title: "Sounds you'll say", line: "Nine sounds that trip an English eye. Hear them, then say them.", note: "Said the Spain way. The voice is the real thing.", items: [
        /* chat's say-line law (10/6): parts by hyphens, the stressed part in capitals, one fixed key (ah eh ee oh oo; th h ny y r rr k b), no silent
           letters, glides written whole. The gold is the letter, the tile is its sound: part / decoy render the sound alone (hola and cafe excepted). */
        { key: "z \u00b7 ce \u00b7 ci", es: "gracias", gold: "c", en: "thank you", rule: "The c here is a soft 'th' in Spain. That is the accent, not a mistake.", more: [["zumo", "z", "juice"], ["cerveza", "c", "beer"]], ipa: "\u02c8\u0261\u027ea.\u03b8jas", say: "GRAH-thyahs", wrong: "GRAH-see-ahs", part: "th", decoy: "s", odd: ["casa", "In casa the c comes before an a: a hard k, not the soft th."] },
        { key: "j \u00b7 ge \u00b7 gi", es: "jam\u00f3n", gold: "j", en: "ham", rule: "The j is rough, from the throat, like clearing it. The 'g' before 'e' or 'i' does the same.", more: [["gente", "g", "people"], ["naranja", "j", "orange"]], ipa: "xa\u02c8mon", say: "hah-MOHN", wrong: "JAH-mohn", part: "h", decoy: "j", odd: ["gato", "In gato the g comes before an a: a plain g, not the rough sound."] },
        { key: "h", es: "hola", gold: "h", en: "hello", rule: "The h is silent, always. Write it, never say it.", more: [["hospital", "h", "hospital"], ["hora", "h", "hour"]], ipa: "\u02c8o.la", say: "OH-lah", wrong: "HOH-lah", part: "oh", decoy: "hoh", odd: ["jam\u00f3n", "The h in the other three is silent. The j in jam\u00f3n is the one you hear."] },
        { key: "ll \u00b7 y", es: "calle", gold: "ll", en: "street", rule: "The ll is the 'y' in yes.", more: [["llave", "ll", "key"], ["paella", "ll", "paella"]], ipa: "\u02c8ka.\u029de", say: "KAH-yeh", wrong: "KAL-ee", part: "y", decoy: "l", odd: ["sal", "One l is a plain l. Only the double ll turns into the y sound."] },
        { key: "\u00f1", es: "ba\u00f1o", gold: "\u00f1", en: "bathroom", rule: "The \u00f1 is the 'ny' in canyon.", more: [["ma\u00f1ana", "\u00f1", "tomorrow"], ["se\u00f1ora", "\u00f1", "madam"]], ipa: "\u02c8ba.\u0272o", say: "BAH-nyoh", wrong: "BAH-noh", part: "ny", decoy: "n", odd: ["nada", "A plain n. Only the \u00f1 with its mark carries the ny."] },
        { key: "v", es: "vino", gold: "v", en: "wine", rule: "The v sounds like a 'b'.", more: [["vale", "v", "okay"], ["veinte", "v", "twenty"]], ipa: "\u02c8bi.no", say: "BEE-noh", wrong: "VEE-noh", part: "b", decoy: "v" },
        { key: "qu", es: "quiero", gold: "qu", en: "I want", rule: "The qu is a plain 'k'. The 'u' is silent.", more: [["queso", "qu", "cheese"], ["aqu\u00ed", "qu", "here"]], ipa: "\u02c8kje.\u027eo", say: "KYEH-roh", wrong: "KWEE-eh-roh", part: "k", decoy: "kw", odd: ["cu\u00e1ndo", "With cu the u is said: kw. With qu it is silent: k."] },
        { key: "r \u00b7 rr", es: "perro", gold: "rr", en: "dog", rule: "One 'r' is a quick tap of the tongue. Two are a roll.", more: [["cerrado", "rr", "closed"], ["carretera", "rr", "road"]], ipa: "\u02c8pe.ro", say: "PEH-rroh", wrong: "PEH-roh", part: "rr", decoy: "r", odd: ["pero", "One r: a single tap. Pero means but; perro means dog."] },
        { key: "\u00e9 \u00b7 \u00e1 \u00b7 \u00ed", es: "caf\u00e9", gold: "\u00e9", en: "coffee", rule: "The \u00e9 is a short, clean 'eh', never 'ay', and the mark says this is the part you lean on. The '\u00e1' in est\u00e1 and the '\u00ed' in d\u00edas work the same way.", more: [["est\u00e1", "\u00e1", "is"], ["d\u00edas", "\u00ed", "days"]], ipa: "ka\u02c8fe", say: "kah-FEH", wrong: "KAF-fay", part: "eh", decoy: "ay" } ] },   /* the wall tests the vowel's own sound (eh / ay); the stress pair lives on the card's confirm (Tom 10/7) */
      { id: "w-hear", topic: "Core phrases", title: "Words you'll hear", emphasis: "hear", line: "What they say to you before you say anything.", items: [
        { es: "Dígame", en: "Go ahead / Tell me", wrong: "Wait a moment", hear: true, tags: ["service"], contextEs: "¿Sí? Dígame.", contextEn: "Yes? Go ahead." },
        { es: "Aquí tiene", en: "Here you go", hear: true, tags: ["service"], contextEs: "Aquí tiene. Gracias.", contextEn: "Here you go. Thanks." },
        { es: "Un momento", en: "One moment", hear: true, tags: ["service"], contextEs: "Un momento, por favor.", contextEn: "One moment, please." },
        { es: "¿Algo más?", en: "Anything else?", hear: true, tags: ["service"], contextEs: "¿Algo más? No, gracias.", contextEn: "Anything else? No, thanks." },
        { es: "¿Todo bien?", en: "Everything okay?", hear: true, tags: ["service"], contextEs: "¿Todo bien? Sí, gracias.", contextEn: "All good? Yes, thanks." },
        { es: "Ahora mismo", en: "Right away", hear: true, tags: ["service"], contextEs: "Sí, ahora mismo.", contextEn: "Yes, right away." },
        { es: "Pase", en: "Come in", until: "ch1-three-words", hear: true, tags: ["service"], contextEs: "Pase, por favor.", contextEn: "Come in, please." },   // re-homes to chapter 3's hotel line when the three words ship ("Pase, pase" lives in What locals say to you)
        { es: "¿Qué tal?", en: "How's it going?", wrong: "What would you like?", staged: "ch1-three-words", hear: true, tags: ["service"], contextEs: "Hola, ¿qué tal?", contextEn: "Hi, how's it going?", note: "A greeting, not a question. Nobody is waiting for an answer." } ] },
      /* NUMBERS, two sessions, the same thirteen (Tom 9/20: one session was the densest load in the chapter with the least ear work):
         · 1 MEETS them (the set card, heard singles, the numeral board, the say keypad, two bills, three how-many rungs);
         · 2 is BY EAR (runs that lean on the neighbor pairs, the bills, the how-many rungs; no new words). `num` is the numeral.
         With "numbers-1" off, · 2 drops out and the kit rule splits · 1 into halves as before. */
      { id: "sp0-numbers", topic: "Core numbers", title: "Numbers · 1", numbers: "meet", line: "One to ten, and the three bills in your hand.", items: [
        { es: "uno", num: 1, en: "one", tags: ["numbers"], contextEs: "Uno, por favor.", contextEn: "One, please." },
        { es: "dos", num: 2, en: "two", tags: ["numbers"], contextEs: "Dos, gracias.", contextEn: "Two, thanks." },
        { es: "tres", num: 3, en: "three", tags: ["numbers"], contextEs: "¿Dos? No, tres.", contextEn: "Two? No, three." },
        { es: "cuatro", num: 4, en: "four", tags: ["numbers"], contextEs: "Cuatro, por favor.", contextEn: "Four, please." },
        { es: "cinco", num: 5, en: "five", tags: ["numbers"], contextEs: "¿Cuatro? No, cinco.", contextEn: "Four? No, five." },
        { es: "seis", num: 6, en: "six", tags: ["numbers"], contextEs: "Sí, seis.", contextEn: "Yes, six." },
        { es: "siete", num: 7, en: "seven", tags: ["numbers"], contextEs: "Siete, por favor.", contextEn: "Seven, please." },
        { es: "ocho", num: 8, en: "eight", tags: ["numbers"], contextEs: "¿Siete? No, ocho.", contextEn: "Seven? No, eight." },
        { es: "nueve", num: 9, en: "nine", tags: ["numbers"], contextEs: "Nueve, gracias.", contextEn: "Nine, thanks." },
        { es: "diez", num: 10, en: "ten", tags: ["numbers"], contextEs: "¿Diez? Vale.", contextEn: "Ten? Okay." },
        { es: "veinte", num: 20, en: "twenty", tags: ["numbers"], contextEs: "¿Veinte? No, diez.", contextEn: "Twenty? No, ten." },
        { es: "cincuenta", num: 50, en: "fifty", tags: ["numbers"], contextEs: "¿Cincuenta? No, veinte.", contextEn: "Fifty? No, twenty." },
        { es: "cien", num: 100, en: "one hundred", tags: ["numbers"], contextEs: "¿Cien? No, cincuenta.", contextEn: "A hundred? No, fifty." } ] },
      { id: "sp0-numbers-ear", topic: "Core numbers", title: "Numbers · 2", numbers: "ear", noDerivedDone: true, line: "A price is said once and then it's gone. This will help you catch it fast.", lineSwap: { staged: "prices-hour", line: "Three numbers in a row, at the speed they are said." }, items: [
        { es: "uno" }, { es: "dos" }, { es: "tres" }, { es: "cuatro" }, { es: "cinco" }, { es: "seis" }, { es: "siete" }, { es: "ocho" }, { es: "nueve" }, { es: "diez" }, { es: "veinte" }, { es: "cincuenta" }, { es: "cien" } ] },
      { id: "w-paying", topic: "Core paying", title: "Paying words", line: "Card or cash, the check, the change, the tip.", items: [   // no heard-price closer here (Tom 9/20: it read as a tack-on after the lap); numbers and paying combine in chapter 2
        { es: "la cuenta", en: "the check", wrong: "the menu", tags: ["money", "restaurant"], contextEs: "La cuenta, por favor.", contextEn: "The check, please." },
        { es: "tarjeta", en: "card", tags: ["money"], contextEs: "¿Tarjeta? Sí.", contextEn: "Card? Yes." },
        { es: "efectivo", en: "cash", wrong: "card", tags: ["money"], contextEs: "¿Tarjeta o efectivo?", contextEn: "Card or cash?" },
        { es: "el cambio", en: "the change", tags: ["money"], contextEs: "El cambio, gracias.", contextEn: "The change, thanks." },
        { es: "la propina", en: "the tip", tags: ["money"], contextEs: "Sí, la propina.", contextEn: "Yes, the tip." },
        { es: "¿cuánto?", en: "how much?", wrong: "what time?", tags: ["money"], contextEs: "¿Cuánto? Diez.", contextEn: "How much? Ten." } ] },
      { id: "w-counter", topic: "Core counter", title: "Counter words", lines: ["Coffee, beer, wine, and how to order at a counter.", "What the barista asks, and the words you answer with."], items: [
        { es: "café", en: "coffee", wrong: "tea", tags: ["drink", "coffee"], contextEs: "Un café, por favor.", contextEn: "A coffee, please." },
        { es: "cortado", en: "cortado (espresso with a little milk)", wrong: "latte (coffee with a lot of milk)", tags: ["drink", "coffee"], contextEs: "Un cortado, gracias.", contextEn: "A cortado, thanks." },
        { es: "con leche", en: "with milk", wrong: "without milk", tags: ["drink", "coffee"], contextEs: "Café con leche.", contextEn: "Coffee with milk." },
        { es: "zumo", en: "juice", staged: "chapter-1-adds", tags: ["drink"], contextEs: "Un zumo, por favor.", contextEn: "A juice, please." },   /* chat 9/25: zumo and t\u00e9 join the counter; placed with the coffee words so the 7/6 split keeps them in Part 1 */
        { es: "t\u00e9", en: "tea", wrong: "coffee", staged: "chapter-1-adds", tags: ["drink"], contextEs: "Un t\u00e9, por favor.", contextEn: "A tea, please." },
        { es: "caña", en: "beer", wrong: "wine", note: "The usual order: a small draft. Un doble is bigger, una jarra a mug.", tags: ["drink"], contextEs: "Una caña, por favor.", contextEn: "A caña, please." },
        { es: "copa", en: "glass (of wine)", wrong: "bottle (of wine)", tags: ["drink"], contextEs: "Una copa, por favor.", contextEn: "A glass, please." },
        { es: "vino", en: "wine", tags: ["drink"], contextEs: "Una copa de vino.", contextEn: "A glass of wine." },
        { es: "agua", en: "water", tags: ["drink"], contextEs: "Agua, por favor.", contextEn: "Water, please." },
        { es: "tapa", en: "tapa (small plate)", wrong: "main course (large plate)", tags: ["food"], contextEs: "Una tapa, gracias.", contextEn: "A tapa, thanks." },
        { es: "para llevar", en: "to go / takeaway", wrong: "to eat here", tags: ["food"], contextEs: "Para llevar, gracias.", contextEn: "To go, thanks." },
        { es: "¿qué le pongo?", en: "what'll it be?", wrong: "anything else?", hear: true, tags: ["service"], contextEs: "¿Qué le pongo? Un café.", contextEn: "What'll it be? A coffee." },
        { es: "que aproveche", en: "enjoy your meal", wrong: "cheers", hear: true, tags: ["service"], contextEs: "Que aproveche. Gracias.", contextEn: "Enjoy. Thanks." } ] },
      { id: "w-table", topic: "Core table", title: "Table words", splitOver: 10, parts: { lines: ["The table, the menu, the bread, and the water.", "What is on the table, from the plate to the dessert."], dietLine: "What is on the table, and the words that keep you safe." }, line: "The table, the menu, the bread, and the water.", lineProfile: { allergies: "The table, the menu, and the words that keep you safe." }, items: [
        { es: "mesa", en: "table", wrong: "the bar", tags: ["restaurant"], contextEs: "Una mesa para dos.", contextEn: "A table for two." },
        { es: "la carta", en: "the menu", wrong: "the check", tags: ["restaurant"], contextEs: "La carta, por favor.", contextEn: "The menu, please." },
        { es: "pan", en: "bread", wrong: "plate", tags: ["food"], contextEs: "Pan, gracias.", contextEn: "Bread, thanks." },
        { part: 2, es: "plato", en: "plate / dish", tags: ["food"], contextEs: "Un plato, por favor.", contextEn: "A plate, please." },
        /* TRIP NOTES, BATCH 4 (Tom's notes 2, 3, 19; chat 11/20d, SHIPPED v645 as "trip-table-another"): four things on a table. With them Table words is eleven and
           splits BY SENSE (the session's `parts`; a word marked `part: 2` is Part 2's): Part 1 getting seated, Part 2 what is on the table, then the
           learner's dietary words. The mark on plato does nothing while the switch is off. The English gloss "glass (for water)" is Code's, beside copa's. */
        { part: 2, es: "vaso", en: "glass (for water)", tags: ["restaurant"], contextEs: "Un vaso de agua, por favor.", contextEn: "A glass of water, please.", note: "A vaso is a plain glass, for water. Wine comes in a copa." },
        { part: 2, es: "botella", en: "bottle", wrong: "glass (for water)", tags: ["restaurant"], contextEs: "Una botella de agua sin gas.", contextEn: "A bottle of still water." },
        { part: 2, es: "tenedor", en: "fork", tags: ["restaurant"], contextEs: "Un tenedor, por favor.", contextEn: "A fork, please." },
        { part: 2, es: "cuchillo", en: "knife", wrong: "fork", tags: ["restaurant"], contextEs: "¿Un cuchillo? Sí, por favor.", contextEn: "A knife? Yes, please." },
        /* TRIP NOTES, BATCH 5 (Tom's notes 11, 21, 26; chat 11/23b, SHIPPED v653 as "trip-table-end"): the end of a meal is mostly heard, so postre is taught as a
           word whose context is the waiter's question. Part 2's line changes with it (`parts.line2`). */
        { part: 2, es: "postre", en: "dessert", wrong: "the check", tags: ["restaurant"], contextEs: "¿Quieren postre o café?", contextEn: "Would you like dessert or coffee?", note: "You will hear this more than you say it. No, gracias is a complete answer. The dessert menu is la carta de postres." },   // "complete" for "full" and the [[marks]] are Tom's (11/23), with chat
        { es: "sin gas", en: "still (no bubbles)", wrong: "sparkling (with bubbles)", tags: ["drink"], contextEs: "Agua sin gas.", contextEn: "Still water." },
        { es: "sin gluten", en: "gluten-free", wrong: "lactose-free", keyed: "gluten", tags: ["dietary"], contextEs: "Sin gluten, por favor.", contextEn: "Gluten-free, please." },   // keyed to a gluten-free or celiac learner while trip-celiac is on (Tom 11/17)
        { es: "Soy celíaco", en: "I'm celiac", wrong: "I'm vegetarian", tid: "c-soy", profile: { needs: "celiac" }, forms: "celiac", variants: ["Soy celiaco"], tags: ["dietary"], contextEs: "Soy celíaco. Sin gluten, por favor.", contextEn: "I'm celiac. Gluten-free, please.", note: "This is the word a Spanish kitchen acts on. Tengo alergia al gluten is understood too." },   // TRIP NOTES, BATCH 2 (chat 11/17): celiac is its own intake answer; the form follows the adjective answer (pack agreementForms.celiac)
        /* chat wrote "dentro / fuera" as one row ("¿Dentro o fuera? Fuera."); split by Code so each word can be the one under
           test without the answer sitting in the sentence (flagged to chat) */
        { es: "dentro", en: "inside", tags: ["restaurant"], contextEs: "¿Dentro o fuera?", contextEn: "Inside or outside?" },
        { es: "fuera", en: "outside", tags: ["restaurant"], contextEs: "Fuera, por favor.", contextEn: "Outside, please." },
        { es: "marisco", en: "shellfish", wrong: "fish", profile: { allergies: "shellfish" }, tags: ["dietary"], contextEs: "Sin marisco, por favor.", contextEn: "No shellfish, please." },
        { es: "frutos secos", en: "nuts", wrong: "dried fruit", profile: { allergies: "nuts" }, tags: ["dietary"], contextEs: "Sin frutos secos, por favor.", contextEn: "No nuts, please." },
        { es: "lácteos", en: "dairy", wrong: "egg", profile: { allergies: "dairy" }, tags: ["dietary"], contextEs: "Sin lácteos, por favor.", contextEn: "No dairy, please." },
        { es: "lactosa", en: "lactose", wrong: "gluten", profile: { needs: "lactose_free" }, tags: ["dietary"], contextEs: "Sin lactosa, por favor.", contextEn: "Lactose-free, please." },   // the Lactose-free need's word (Tom's chip)
        /* the four allergens chat's table did not list, written to chat's exact pattern (flagged to chat) */
        { es: "cacahuetes", en: "peanuts", wrong: "almonds", profile: { allergies: "peanuts" }, tags: ["dietary"], contextEs: "Sin cacahuetes, por favor.", contextEn: "No peanuts, please." },
        { es: "huevo", en: "egg", wrong: "dairy", profile: { allergies: "eggs" }, tags: ["dietary"], contextEs: "Sin huevo, por favor.", contextEn: "No egg, please." },
        { es: "pescado", en: "fish", wrong: "shellfish", profile: { allergies: "fish" }, tags: ["dietary"], contextEs: "Sin pescado, por favor.", contextEn: "No fish, please." },
        { es: "soja", en: "soy", wrong: "peanuts", profile: { allergies: "soy" }, tags: ["dietary"], contextEs: "Sin soja, por favor.", contextEn: "No soy, please." },
        { es: "carne", en: "meat", wrong: "fish", profile: { needs: "vegetarian" }, tags: ["dietary"], contextEs: "Sin carne, por favor.", contextEn: "No meat, please." },
        { es: "vegetariano", en: "vegetarian", wrong: "vegan", profile: { needs: "vegetarian" }, tags: ["dietary"], contextEs: "Vegetariano, por favor.", contextEn: "Vegetarian, please." } ] },
      { id: "w-street", topic: "Core street", title: "Street words", noSplit: true, line: "Right, left, straight, close, far. Enough to get you back on the right street.", items: [   // one ten-word session: directions, then places (Tom 9/20; two fives ran under three minutes)
        { es: "a la derecha", en: "to the right", tags: ["directions"], contextEs: "A la derecha, gracias.", contextEn: "To the right, thanks." },
        { es: "a la izquierda", en: "to the left", wrong: "to the right", tags: ["directions"], contextEs: "A la izquierda, gracias.", contextEn: "To the left, thanks." },
        { es: "todo recto", en: "straight ahead", wrong: "to the left", tags: ["directions"], contextEs: "Todo recto, gracias.", contextEn: "Straight ahead, thanks." },
        { es: "cerca", en: "near / close", wrong: "far", tags: ["directions"], contextEs: "Sí, cerca.", contextEn: "Yes, close." },
        { es: "lejos", en: "far", wrong: "near", tags: ["directions"], contextEs: "¿Cerca? No, lejos.", contextEn: "Close? No, far." },
        { es: "la farmacia", en: "the pharmacy", wrong: "the hospital", tags: ["place", "health"], contextEs: "¿La farmacia? Cerca.", contextEn: "The pharmacy? Close." },
        { es: "la estación", en: "the train station", tags: ["place", "transport"], contextEs: "¿La estación? Todo recto.", contextEn: "The train station? Straight ahead." },
        { es: "el metro", en: "the metro", wrong: "the bus", tags: ["place", "transport"], contextEs: "El metro, a la izquierda.", contextEn: "The metro, to the left." },
        { es: "taxi", en: "taxi", wrong: "the metro", tags: ["transport"], contextEs: "Un taxi, por favor.", contextEn: "A taxi, please." },
        { es: "el hotel", en: "the hotel", wrong: "the hospital", tags: ["place", "lodging"], contextEs: "El hotel, cerca.", contextEn: "The hotel, close." } ] },
      /* THE BATHROOM (Tom 9/20): "el baño" is what you SAY; the door READS one of four things, because every restaurant labels it
         its own way. After Street words, so the directions in these contexts are already met. Flagged to chat. */
      { id: "w-bathroom", topic: "Core bathroom", title: "Bathroom words", line: "What the door says, and the five words you say there.", items: [   // chat 11/5: five to ten; the signs are read items, al fondo is the answer you hear
        { es: "servicios", en: "bathrooms", wrong: "the key", tags: ["bathroom"], contextEs: "Perdón, ¿los servicios?", contextEn: "Excuse me, the bathrooms?", note: "Ask for los servicios or los aseos. Baño is understood, and it says where you are from. In Catalonia the door may say Lavabos." },
        { es: "aseos", en: "restrooms", wrong: "out of order", read: true, tags: ["signs", "bathroom"], contextEs: "Aseos, a la derecha.", contextEn: "Restrooms, to the right." },
        { es: "baño", en: "bathroom", wrong: "toilet paper", tags: ["bathroom"], contextEs: "¿El baño? Al fondo.", contextEn: "The bathroom? At the back." },
        { es: "al fondo", en: "at the back", wrong: "to the right", hear: true, tags: ["bathroom", "directions"], contextEs: "Al fondo, a la derecha.", contextEn: "At the back, to the right." },
        { es: "la llave", en: "the key", wrong: "the door", tags: ["bathroom"], contextEs: "La llave, por favor.", contextEn: "The key, please." },
        { es: "papel", en: "toilet paper", wrong: "the key", tags: ["bathroom"], contextEs: "No hay papel.", contextEn: "There's no toilet paper.", note: "Papel here is toilet paper. If the stall has none, ask at the bar." },
        { es: "solo clientes", en: "customers only", wrong: "out of order", read: true, tags: ["signs", "bathroom"], contextEs: "Solo clientes. Vale.", contextEn: "Customers only. Okay." },
        { es: "fuera de servicio", en: "out of order", read: true, tags: ["signs", "bathroom"], contextEs: "Fuera de servicio. Vale.", contextEn: "Out of order. Okay." } ] },
      { id: "w-signs", topic: "Core signs", title: "Signs you'll read", emphasis: "read", plates: true, noSplit: true, line: "Ten signs you read, not say. So you stop pushing the pull door.", items: [
        { es: "Salida", wall: "You want to leave.", place: "Over the door you leave through.", act: { sit: "You want to leave. Do you take this door?", opts: ["Yes", "No"], ok: 0 }, need: "The museum is done. You're looking for the way out.", en: "Exit", read: true, tags: ["signs"], contextEs: "¿La salida? A la derecha.", contextEn: "The exit? To the right." },
        { es: "Entrada", wall: "The way in.", place: "Over the door you enter through.", act: { sit: "You want to go in. Do you take this door?", opts: ["Yes", "No"], ok: 0 }, need: "The supermarket has two doors. You want the one that goes in.", en: "Entrance", wrong: "Exit", read: true, tags: ["signs"], contextEs: "¿La entrada? Todo recto.", contextEn: "The entrance? Straight ahead." },
        { es: "Empujar", wall: "The door you push.", place: "Near the door handle.", act: { sit: "You're at the door. What do you do?", opts: ["Push", "Pull"], ok: 0 }, en: "Push", read: true, tags: ["signs"], contextEs: "Empujar. Vale.", contextEn: "Push. Okay." },
        { es: "Tirar", wall: "The door you pull.", place: "Near the door handle.", act: { sit: "You're at the door. What do you do?", opts: ["Pull", "Push"], ok: 0 }, en: "Pull", wrong: "Push", read: true, tags: ["signs"], contextEs: "Tirar, no empujar.", contextEn: "Pull, not push." },
        { es: "Abierto", wall: "A shop you can walk into.", place: "In the shop window.", act: { sit: "It's the shop you wanted. Do you go in?", opts: ["Yes", "No"], ok: 0 }, need: "It's 8 in the morning and half the caf\u00e9s are still shut. You want one you can walk into.", en: "Open", read: true, tags: ["signs"], contextEs: "Abierto. Vale.", contextEn: "Open. Okay." },
        { es: "Cerrado", wall: "The shop that's shut.", place: "In the shop window.", act: { sit: "It's the shop you wanted. Do you go in?", opts: ["Yes", "No"], ok: 1 }, en: "Closed", read: true, tags: ["signs"], contextEs: "Cerrado. Vale.", contextEn: "Closed. Okay." },
        /* Libre / Ocupado take the airport pair's seats (Tom 9/20): Salidas / Llegadas are posted with English at Spanish airports and big
           stations and stay in chapter 3's Reading the airport; these two are never translated (a taxi's light, a bathroom lock, a table).
           Contexts are Code's drafts to chat's rule (taxi and el baño are already met), flagged for the voice pass. */
        { es: "Libre", wall: "The taxi that will stop.", place: "On a toilet lock, and in a taxi's window.", act: { sit: "You need a taxi. Do you flag this one?", opts: ["Yes", "No"], ok: 0 }, need: "You need a taxi. The card in the window says which one will stop.", en: "Free / vacant", read: true, tags: ["signs"], contextEs: "¿El taxi? Libre.", contextEn: "The taxi? Free." },
        { es: "Ocupado", wall: "The toilet in use.", place: "On a toilet lock, and in a taxi's window.", act: { sit: "You need the toilet. Do you go in?", opts: ["Yes", "No"], ok: 1 }, en: "Occupied / taken", read: true, tags: ["signs"], contextEs: "¿El baño? Ocupado.", contextEn: "The bathroom? Occupied." } ,
        // chat 11/5b: the two door plates, full Signs shape; the act is keyed to the intake's forms answer (-o is m, -a is f) and skipped on neutral or none
        { es: "Caballeros", en: "Men", wrong: "Women", read: true, tags: ["signs", "bathroom"], place: "On one of the two bathroom doors.", wall: "The men's door.", act: { gender: "m", sit: "You need the bathroom. Is this your door?", opts: ["Yes", "No"], ok: 0 }, need: "Two doors and no pictures. Your friend asks which one is his.", note: "Caballeros is gentlemen. Some doors say Hombres, or just an H.", contextEs: "Caballeros, a la derecha.", contextEn: "Men, to the right." },
        { es: "Señoras", en: "Women", wrong: "Men", read: true, tags: ["signs", "bathroom"], place: "On the other bathroom door.", wall: "The women's door.", act: { gender: "f", sit: "You need the bathroom. Is this your door?", opts: ["Yes", "No"], ok: 0 }, need: "Two doors and no pictures. Your friend asks which one is hers.", note: "Señoras is ladies. Some doors say Mujeres, or just an M.", contextEs: "Señoras, a la izquierda.", contextEn: "Women, to the left." } ] },
      { id: "w-days", topic: "Core signs", title: "Days you'll read", emphasis: "read", staged: "chapter-1-adds", plates: true,
        /* THE TIMETABLES (Tom 9/26): the days are met one by one as plates, then read on real Horario plates in the 24-hour clock, with
           three fixed answers (Go in / Come back later / Closed today) that never quote the plate. Plates vary so a day's calendar slot is
           not a shortcut. Code's drafts for chat's pass. Each situation records against its day. */
        tables: [
          /* THREE STORIES, two or three beats each (Tom 9/28): the first beat is what you do (Go in / Come back later / Come back
             tomorrow, each right exactly once across the session); the second, a friend asks and you read the plate to answer. The
             stories play in a shuffled order; the beats inside keep their order. Code's drafts for chat's pass. */
          { place: "the electronics store", rows: [["Lunes", "Cerrado"], ["Martes \u2013 Viernes", "9:00 \u2013 14:00 \u00b7 17:00 \u2013 20:00"], ["S\u00e1bado", "9:00 \u2013 14:00"], ["Domingo", "Cerrado"]],
            sits: [{ sit: "Tuesday, 15:30. You need a charger and get to the electronics store. The door says this. You:", ok: 1, day: "martes" },
                   { sit: "What time do you come back?", opts: ["14:00", "17:00", "20:00"], ok: 1, day: "martes" },
                   { sit: "Saturday, 14:30. Back at the electronics store, and the door says this. You:", opts: ["Come back later", "Come back tomorrow", "Come back Monday"], ok: 2, day: "s\u00e1bado" }] },
          { place: "the museum", rows: [["Lunes", "Cerrado"], ["Martes \u2013 Domingo", "10:00 \u2013 19:00"]],
            sits: [{ sit: "Monday, 12:00. You reach the museum entrance and see this. You:", ok: 2, day: "lunes" },
                   { sit: "Your friend asks what time it opens tomorrow. You say:", opts: ["9:00", "10:00", "12:00"], ok: 1, day: "martes" }] },
          { place: "the caf\u00e9", rows: [["L \u2013 S", "7:00 \u2013 20:00"], ["D", "8:00 \u2013 14:00"]],   /* the caf\u00e9 posts the letters, as many shops do */
            sits: [{ sit: "Saturday, 15:00. You get to the caf\u00e9 and see this. You:", ok: 0, day: "s\u00e1bado" },
                   { sit: "Sunday morning. Your friend asks what time they open. You say:", opts: ["7:00", "8:00", "14:00"], ok: 1, day: "domingo" }] } ],
        line: "Seven words on every shop door.", items: [
        /* DAYS (chat 9/25: a chapter-1 READ session after Signs, base-layer by the chapter-0 rule; "los lunes" uses wait for chapter 3).
           Contexts are Code's drafts to the rule (cerrado / abierto met in Signs; el / los as glue), flagged for the voice pass. The cards capitalized as Signs are (read as posted; one case per session); the sentence keeps the lowercase day. */
        { es: "Lunes", abbr: "L", place: "On the business hours sign, by the door.", en: "Monday", read: true, tags: ["days"], contextEs: "Cerrado los lunes.", contextEn: "Closed on Mondays." },
        { es: "Martes", abbr: "M", place: "On the business hours sign, by the door.", en: "Tuesday", read: true, tags: ["days"], contextEs: "Abierto el martes.", contextEn: "Open on Tuesday." },
        { es: "Mi\u00e9rcoles", abbr: "X", place: "On the business hours sign, by the door.", en: "Wednesday", read: true, tags: ["days"], contextEs: "\u00bfEl mi\u00e9rcoles? Cerrado.", contextEn: "Wednesday? Closed." },
        { es: "Jueves", abbr: "J", place: "On the business hours sign, by the door.", en: "Thursday", read: true, tags: ["days"], contextEs: "Abierto el jueves.", contextEn: "Open on Thursday." },
        { es: "Viernes", abbr: "V", place: "On the business hours sign, by the door.", en: "Friday", read: true, tags: ["days"], contextEs: "\u00bfEl viernes? S\u00ed.", contextEn: "Friday? Yes." },
        { es: "S\u00e1bado", abbr: "S", place: "On the business hours sign, by the door.", en: "Saturday", read: true, tags: ["days"], contextEs: "Abierto el s\u00e1bado.", contextEn: "Open on Saturday." },
        { es: "Domingo", abbr: "D", place: "On the business hours sign, by the door.", en: "Sunday", read: true, tags: ["days"], contextEs: "Cerrado el domingo.", contextEn: "Closed on Sunday.", note: "On the sign it is just Domingo. When it says when, the day takes el: Cerrado el domingo, closed on Sunday." } ] },   // chat 11/7: the el note (the same string rides the correction when only el was missing; lesson.js DAY_EL_NOTE)
      { id: "w-help", topic: "Core help", title: "Help words", line: "The words for the day you hope never comes.", items: [
        { es: "ayuda", en: "help", tags: ["emergency"], contextEs: "Ayuda, por favor.", contextEn: "Help, please." },
        { es: "médico", en: "doctor", tags: ["emergency", "health"], contextEs: "Un médico, por favor.", contextEn: "A doctor, please." },
        { es: "hospital", en: "hospital", wrong: "pharmacy", tags: ["emergency", "health"], contextEs: "¿El hospital? Cerca.", contextEn: "The hospital? Close." },
        { es: "policía", en: "police", wrong: "doctor", tags: ["emergency"], contextEs: "La policía, por favor.", contextEn: "The police, please." },
        { es: "emergencia", en: "emergency", wrong: "help", tags: ["emergency"], contextEs: "Emergencia. Ayuda.", contextEn: "Emergency. Help." },
        { es: "urgente", en: "urgent", wrong: "later", tags: ["emergency"], contextEs: "Urgente, por favor.", contextEn: "Urgent, please." } ] }
    ],
    /* THE ASKS (chapter 2 opens with them; STAGED "asks-1"): a frame and a slot, met four at a time in order of importance (Tom + chat 9/25).
       The kit shape: four cards, the words board, then per ask "Which one do you say?" (chat's situations, two each), build the sentence from
       met words, and the listening board. gloss = the word glosses for the reveal (chat's table). Contexts and the session line are Code's drafts. */
    asks: [
      /* sits: [place, want] (shape B2, Tom 10/5): the place rides in the direction row, the want is the line, and the want never uses the
         ask's own English. words: the ask's word glosses, tapped under the answer. hint: the context sentence's English, piece by piece, with
         the Spanish each piece hides (English order; the Spanish order stays the learner's to work out). */
      { id: "asks-1", staged: "asks-1", topic: "First sentences", title: "The asks \u00b7 Part 1", line: "Want, bring, where, how much. The four you will use most.", items: [
        { es: "Quiero ___", en: "I want ___", wrong: "I need ___", tags: ["asks"], words: [["Quiero", "I want"]], contextEs: "Quiero un caf\u00e9.", contextEn: "I want a coffee.", note: "Quiero is not rude in Spain. Add por favor and it is exactly what a local says.",   /* the register, said once, where Quiero is first met (moved from the Table sentence, Tom 10/28) */
          hint: [["I want", "quiero"], ["a", "un"], ["coffee.", "caf\u00e9"]],
          sits: [["At the counter", "You're ready to order a coffee."], ["At the bakery", "That pastry in the case is the one."], ["At the bar", "A glass of the house red."], ["At the market", "That cheese, the one on the left."], ["At the kiosk", "A bottle of water for the walk."], ["At the ticket window", "Two for the four o'clock."]] },
        { es: "\u00bfMe puede traer ___?", en: "Could you bring me ___?", tags: ["asks"], words: [["Me", "me"], ["puede", "could you"], ["traer", "bring"]], contextEs: "\u00bfMe puede traer la cuenta?", contextEn: "Could you bring me the check?",
          note: "You will also hear Spaniards say the shortened version, \u00bfMe trae...?, so listen for it. Keep in mind that puede adds the politeness. The waiter's side of it is traigo: Ya lo traigo, I'll bring it now.",   /* traigo is live in four replies and nothing said it was traer (Tom asked 11/24, chat 11/24; the addition is Tom's to cut) */   /* the ear meets the short form; the mouth keeps the polite one (Tom 10/25) */
          hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["the check?", "la cuenta"]],
          sits: [["At the table", "You need the check."], ["At the table", "The glasses are empty. More water."], ["At the table", "The menu never came."], ["At the table", "Your fork is on the floor."], ["At the hotel desk", "The room has no towels."], ["At the table", "The basket is empty and you'd like more bread."]] },
        { es: "\u00bfD\u00f3nde est\u00e1 ___?", en: "Where is ___?", tags: ["asks"], words: [["D\u00f3nde", "where"], ["est\u00e1", "is"]], contextEs: "\u00bfD\u00f3nde est\u00e1 el ba\u00f1o?", contextEn: "Where is the bathroom?",
          hint: [["Where", "d\u00f3nde"], ["is", "est\u00e1"], ["the bathroom?", "el ba\u00f1o"]],
          sits: [["In the restaurant", "You need the bathroom."], ["On the street", "You can't find the metro."], ["In the station", "Platform four is on none of the signs."], ["On the street", "The pharmacy was supposed to be on this corner."], ["In the hotel", "The breakfast room, somewhere downstairs."], ["In the museum", "The exit, after two hours of rooms."]] },
        { es: "\u00bfCu\u00e1nto cuesta ___?", en: "How much is ___?", tags: ["asks"], words: [["Cu\u00e1nto", "how much"], ["cuesta", "it costs"]], contextEs: "\u00bfCu\u00e1nto cuesta el taxi?", contextEn: "How much is the taxi?",
          hint: [["How much", "cu\u00e1nto"], ["is", "cuesta"], ["the taxi?", "el taxi"]],
          sits: [["In a shop", "The scarf has no price tag."], ["At the ticket window", "You need the price before you buy."], ["At the market", "The olives are sold by weight and there's no sign."], ["In the taxi", "Before you get in: the ride to the airport."], ["At the kiosk", "The map in the window has no price tag."], ["At the counter", "A coffee and a pastry, and you're counting coins."]] } ] },
      /* THE ASKS · PART 2 (STAGED "asks-2"). Four, all askable (Tom 10/19 on Code's recommendation, chat's 9/25 list amended): Tengo alergia a
         is a statement and moves to the rooms refit keyed to the intake; ¿A qué hora? waits for Numbermachine (its replies are all times);
         ¿Puedo? takes the seat. Contexts, hints and situations are Code's drafts (ledger 10/19) except ¿Tiene?'s situations, which are chat's. */
      { id: "asks-2", staged: "asks-2", topic: "First sentences", title: "The asks · Part 2", line: "Need, is there, do you have, can I. Four more ways to ask.", items: [
        /* the essence test (Tom 10/19): NEED = a real need you cannot do without right now; IS THERE = an open question to the world, whether a
           thing exists here at all; DO YOU HAVE = a specific thing, asked of the one person who knows or stocks it; CAN I = permission. The
           lines name the thing (it is the slot); the answer is which frame you reach for, so the situation makes that unmistakable. */
        { es: "Necesito ___", en: "I need ___", wrong: "I want ___", tags: ["asks"], words: [["Necesito", "I need"]], contextEs: "Necesito un taxi.", contextEn: "I need a taxi.",
          hint: [["I need", "necesito"], ["a taxi.", "un taxi"]],
          sits: [["At the hotel desk", "Someone in your group is sick, and it's getting worse."], ["On the street", "It's 2am. The metro is closed and the hotel is across town."], ["At the pharmacy", "The headache has lasted all day. Something for it, now."], ["At the hotel desk", "Your phone is at 1% and the charger is in another country."], ["On the street", "Your bag was just stolen. The police."], ["In the station", "The last train leaves in five minutes. A ticket, fast."]] },
        { es: "¿Hay ___?", en: "Is there ___?", tags: ["asks"], words: [["Hay", "is there"]], contextEs: "¿Hay una farmacia cerca?", contextEn: "Is there a pharmacy nearby?",
          hint: [["Is there", "hay"], ["a pharmacy", "una farmacia"], ["nearby?", "cerca"]],
          sits: [["On the street", "You cut your finger. You need a band-aid and have no idea if there's a pharmacy around here."], ["In a café", "You used all of your data. You want to know if this place has any wifi at all."], ["At the restaurant door", "No reservation. Any chance of a table tonight?"], ["At the table", "You can't eat gluten. Anything on the menu without it?"], ["On the street", "A cash machine, anywhere in this neighbourhood?"], ["At the hotel desk", "A room for tonight, if any is free."]] },
        { es: "¿Tiene ___?", en: "Do you have ___?", tags: ["asks"], words: [["Tiene", "you have"]], contextEs: "¿Tiene cambio?", contextEn: "Do you have change?",
          hint: [["Do you have", "tiene"], ["change?", "cambio"]],
          sits: [["In the taxi", "You're paying with a fifty, and the driver may not carry change."], ["At the pharmacy", "You want ibuprofen. The pharmacist knows if it's in stock."], ["In a shop", "The same shirt, a size up. The clerk would know."], ["At the kiosk", "A charger for your phone, maybe behind the counter."], ["At the counter", "Oat milk. The barista knows what's in the fridge."], ["At the hotel desk", "A map of the city; the desk usually keeps some."]] },
        { es: "¿Puedo ___?", en: "Can I ___?", tags: ["asks"], words: [["Puedo", "can I"]], contextEs: "¿Puedo pagar con tarjeta?", contextEn: "Can I pay by card?",
          hint: [["Can I", "puedo"], ["pay", "pagar"], ["by card?", "con tarjeta"]],
          sits: [["At the café", "There's one empty table outside and you'd like to take it."], ["In a shop", "The jacket looks right. You'd like to try it on first."], ["At the counter", "You'd rather pay by card than cash."], ["In the museum", "You'd love a photo of the painting."], ["At the hotel desk", "Checkout is at noon; you'd like to leave the bags until five."], ["On the train", "The window seat is empty and you'd like it."]] } ] },
              /* What they say back · Part 1 retired 10/28 (never live): its beat is the exchange inside each place session; every reply it
           taught is heard there except ¿Con leche?, which rides chapter 1's con leche card. */
    ],
    /* SENTENCES BY PLACE (Tom 10/24; STAGED "sentences-1"): chapter 2's second half. The asks filled with chapter 1's words, one place
       at a time: build it, hear it, the exchange (you said it, they answer, pick what it meant), the board. Every word met in chapter 1;
       a greeting opens the sentences where a real counter would hear one. A sentence that already lives in the pack reuses that item.
       Replies are heard lines: met ones are met, the rest are chapter 2's hear words. The lists are Code's drafts for chat's pass. */
    sentences: [
      { id: "sent-counter", sentences: true, noSplit: true, place: "At the counter", topic: "Sentences by place", title: "Counter sentences", line: "How to order, listen, and respond at the counter.", examples: ["Quiero", "\u00bfMe pone?", "\u00bfTiene?", "caf\u00e9", "ca\u00f1a", "tapas"],
        /* FRAMES, NOT REPEATS (Tom 10/25): each ask has three sentences at the counter; the ladder spreads them across its beats
           (build one, hear-and-build another, answer a third), so the frame is met five times through different words and no
           sentence more than twice. Every word met in chapter 1. The pick's wrong answers (near) turn on the frame or one word. */
        items: [
          { frame: "quiero", es: "Hola. Quiero un caf\u00e9 con leche.", en: "Hello. I want a coffee with milk.", hint: [["Hello.", "hola"], ["I want", "quiero"], ["a coffee", "un caf\u00e9"], ["with milk.", "con leche"]], near: ["Hello. Can you make a coffee with milk?", "Hello. I want a coffee, no milk."], replies: [["Marchando", "Coming right up"], ["\u00bfAlgo m\u00e1s?", "Anything else?"], ["Ahora mismo", "Right away"]], replies2: [["¿Para llevar?", "To go?"], ["Son dos", "That's two"], ["Marchando", "Coming right up"]] },
          { frame: "quiero", es: "Quiero dos ca\u00f1as.", en: "I want two beers.", hint: [["I want", "quiero"], ["two", "dos"], ["beers.", "ca\u00f1as"]], near: ["Can I have two beers?", "I want one beer."], replies: [["Marchando", "Coming right up"], ["\u00bfAlgo m\u00e1s?", "Anything else?"], ["Aqu\u00ed tiene", "Here you go"]], replies2: [["Vale, dos", "Okay, two"], ["¿Cañas o dobles?", "Small or large?"], ["Aquí tiene", "Here you go"]] },
          /* THE COUNTER'S PLACE FRAME (chat 10/27, SHIPPED v545): ¿Me pone ___?, the bar's own ask, the mirror of the heard ¿Qué le pongo?.
             Spain only (poner as the serving verb does not travel; Mexico's counter frame is ¿Me da?). The mouth keeps usted (pone); pones is told once. */
          { card: true, es: "¿Me pone ___?", en: "Could you get me ___?", wrong: "Do you have ___?", words: [["Me", "me"], ["pone", "could you get"]], contextEs: "¿Me pone una caña?", contextEn: "Could you get me a beer?", note: "An ask built for the bar. The barman asks you ¿Qué le pongo?, and ¿Me pone? is your side of the same verb." },
          { frame: "me pone", es: "¿Me pone un cortado para llevar?", en: "Could you get me a cortado to go?", hint: [["Could you", "pone"], ["get me", "me"], ["a cortado", "un cortado"], ["to go?", "para llevar"]], near: ["Could you get me a cortado to drink here?", "Is there a cortado to go?"], replies: [["Marchando", "Coming right up"], ["Ahora mismo", "Right away"], ["¿Algo más?", "Anything else?"]], replies2: [["Un cortado, vale", "A cortado, okay"], ["¿Solo uno?", "Just one?"], ["Ahora mismo", "Right away"]] },
          { frame: "me pone", es: "¿Me pone una caña, por favor?", en: "Could you get me a beer, please?", hint: [["Could you", "pone"], ["get me", "me"], ["a beer,", "una caña"], ["please?", "por favor"]], near: ["Could you get me a glass of wine, please?", "I want a beer, please."], replies: [["Marchando", "Coming right up"], ["Aquí tiene", "Here you go"], ["¿Algo más?", "Anything else?"]], replies2: [["¿Caña o doble?", "Small or large?"], ["Son dos con cincuenta", "That's two fifty"], ["Marchando", "Coming right up"]] },
          { frame: "tiene", keyed: "gluten", swap: { staged: "three-to-a-tag", ctag: "tiene gluten" }, es: "\u00bfTiene algo sin gluten?", en: "Do you have anything gluten-free?", hint: [["Do you have", "tiene"], ["anything", "algo"], ["gluten-free?", "sin gluten"]], near: ["Is there anything gluten-free?", "Do you have anything without milk?"], replies: [["S\u00ed, claro", "Yes, of course"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["Sí, varias cosas", "Yes, several things"], ["Poca cosa", "Not much"], ["Le enseño la carta", "I'll show you the menu"]] },
          /* THE DIETARY LINES, RE-CUT (chat 11/19, under "trip-celiac"; supersedes the 10/28 carrier rules). A "sin ___" line exists only where Spain itself
             labels food that way: sin gluten, sin lactosa, vegetariano. So the carriers are written per form, never slot-swapped, and no reply names
             a dish. Allergies get none: their sweep is the allergen menu (Table sentences). The lactose and vegetarian hints and near misses are Code's,
             derived from the gluten line's. */
          { frame: "tiene", tid: "l-algo", profile: { needs: "lactose_free" }, swap: { staged: "three-to-a-tag", ctag: "tiene lactosa" }, es: "¿Tiene algo sin lactosa?", en: "Do you have anything lactose-free?", hint: [["Do you have", "tiene"], ["anything", "algo"], ["lactose-free?", "sin lactosa"]], near: ["Is there anything lactose-free?", "Do you have anything gluten-free?"], replies: [["Sí, varias cosas", "Yes, several things"], ["Poca cosa", "Not much"], ["Le enseño la carta", "I'll show you the menu"]] },
          { frame: "tiene", tid: "v-algo", profile: { needs: "vegetarian" }, swap: { staged: "three-to-a-tag", ctag: "tiene vegetariano" }, es: "¿Tiene algo vegetariano?", en: "Do you have anything vegetarian?", hint: [["Do you have", "tiene"], ["anything", "algo"], ["vegetarian?", "vegetariano"]], near: ["Is there anything vegetarian?", "Do you have anything gluten-free?"], replies: [["Sí, varias cosas", "Yes, several things"], ["Poca cosa", "Not much"], ["Le enseño la carta", "I'll show you the menu"]] },   // algo vegetariano never changes with the speaker: no forms
          { frame: "tiene", tid: "l-leche", profile: { needs: "lactose_free" }, swap: { staged: "three-to-a-tag", ctag: "tiene lactosa" }, es: "¿Tiene leche sin lactosa?", en: "Do you have lactose-free milk?", hint: [["Do you have", "tiene"], ["milk", "leche"], ["lactose-free?", "sin lactosa"]], near: ["Do you have coffee with milk?", "Do you have lactose-free bread?"], replies: [["Sí, claro", "Yes, of course"], ["Solo de avena", "Only oat"], ["No, solo normal", "No, only regular"]] },
          { frame: "tiene", tid: "g-cerveza", profile: { needs: ["gluten_free", "celiac"] }, swap: { staged: "three-to-a-tag", ctag: "tiene gluten" }, es: "¿Tiene cerveza sin gluten?", en: "Do you have gluten-free beer?", hint: [["Do you have", "tiene"], ["beer", "cerveza"], ["gluten-free?", "sin gluten"]], near: ["Do you have gluten-free bread?", "Could you get me a beer?"], replies: [["Sí, en botella", "Yes, in a bottle"], ["No, solo normal", "No, only regular"], ["Un momento", "One moment"]], note: "Caña is a draft beer. Gluten-free beer usually comes in a bottle, so ask for cerveza." },
          { frame: "tiene", es: "\u00bfTiene t\u00e9 con leche?", en: "Do you have tea with milk?", hint: [["Do you have", "tiene"], ["tea", "t\u00e9"], ["with milk?", "con leche"]], near: ["Do you have coffee with milk?", "Is there tea with milk?"], replies: [["S\u00ed, claro", "Yes, of course"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["Té sí, leche no", "Tea yes, milk no"], ["Solo café", "Only coffee"], ["Sí, claro", "Yes, of course"]] },
          { frame: "tiene", es: "\u00bfTiene agua sin gas?", en: "Do you have still water?", hint: [["Do you have", "tiene"], ["still water?", "agua sin gas"]], near: ["Is there still water?", "Do you have sparkling water?"], replies: [["S\u00ed, claro", "Yes, of course"], ["No, lo siento", "No, sorry"], ["Aqu\u00ed tiene", "Here you go"]], replies2: [["Sí, aquí tiene", "Yes, here you go"], ["Solo con gas", "Only sparkling"], ["¿Una o dos?", "One or two?"]] },
          { frame: "hay", es: "\u00bfHay mesa dentro?", en: "Is there a table inside?", hint: [["Is there", "hay"], ["a table", "mesa"], ["inside?", "dentro"]], near: ["Is there a table outside?", "Do you have a table inside?"], replies: [["S\u00ed, hay", "Yes, there is"], ["No hay", "There isn't"], ["Dentro no, fuera s\u00ed", "Not inside. Outside, yes"]], replies2: [["Sí, al final", "Yes, at the end"], ["Dentro no, fuera sí", "Not inside. Outside, yes"], ["No hay", "There isn't"]] },
          /* croissant is a cognate, so it needs no chapter 1 card (Tom 10/25): the sentence's own hint carries it, the reveal's note its Spanish
             spelling. The pan line (¿Hay pan para la mesa?) moved out: bread for the table is a Table sentence, kept for that session. */
          { frame: "hay", es: "\u00bfHay croissants de chocolate?", en: "Are there chocolate croissants?", note: "Also spelled cruas\u00e1n, which is how it sounds.", hint: [["Are there", "hay"], ["chocolate", "de chocolate"], ["croissants?", "croissants"]], near: ["Do you have chocolate croissants?", "Are there plain croissants?"], replies: [["S\u00ed, claro", "Yes, of course"], ["No, solo normales", "No, only plain ones"], ["Un momento", "One moment"]], replies2: [["Sí, dos", "Yes, two"], ["No, solo normales", "No, only plain"], ["Hoy no", "Not today"]] },
          { frame: "hay", tid: "v-tapas", profile: { needs: "vegetarian" }, es: "¿Hay tapas vegetarianas?", en: "Are there vegetarian tapas?", hint: [["Are there", "hay"], ["tapas", "tapas"], ["vegetarian?", "vegetarianas"]], near: ["Do you have vegetarian tapas?", "Are there tapas with meat?"], replies: [["Sí, estas tres", "Yes, these three"], ["Solo una", "Only one"], ["No hay", "There isn't"]] },   // vegetarianas agrees with tapas, never with the learner: no forms
          { frame: "me puede traer", es: "Buenos d\u00edas. \u00bfMe puede traer un zumo?", note: "Shortened on the street to \u00bfMe trae...? Keep an ear out for it.", en: "Good morning. Could you bring me a juice?", hint: [["Good morning.", "buenos d\u00edas"], ["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["a juice?", "un zumo"]], near: ["Good morning. Can I have a juice?", "Good morning. Could you bring me water?"], replies: [["Claro", "Of course"], ["Ahora mismo", "Right away"], ["Un momento", "One moment"]], replies2: [["¿De naranja?", "Orange?"], ["Sí, ¿y un café?", "Yes, and a coffee?"], ["Claro", "Of course"]] },
          { frame: "me puede traer", es: "\u00bfMe puede traer agua sin gas?", note: "Shortened on the street to \u00bfMe trae...? Keep an ear out for it.", en: "Could you bring me still water?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["still water?", "agua sin gas"]], near: ["Could you bring me sparkling water?", "Is there still water?"], replies: [["Claro", "Of course"], ["Ahora mismo", "Right away"], ["Aqu\u00ed tiene", "Here you go"]], replies2: [["¿Sin gas? Vale", "Still? Okay"], ["Sí, para la mesa", "Yes, for the table"], ["Aquí tiene", "Here you go"]] },
          { frame: "puedo", es: "\u00bfPuedo pagar con tarjeta?", en: "Can I pay by card?", hint: [["Can I", "puedo"], ["pay", "pagar"], ["by card?", "con tarjeta"]], near: ["Can I pay in cash?", "Do you take cards?"], replies: [["S\u00ed, claro", "Yes, of course"], ["Solo efectivo", "Cash only"], ["Un momento", "One moment"]], replies2: [["Solo efectivo", "Cash only"], ["Mínimo diez", "Ten minimum"], ["Sí, claro", "Yes, of course"]] },
          { frame: "puedo", es: "\u00bfPuedo pagar en efectivo?", en: "Can I pay in cash?", hint: [["Can I", "puedo"], ["pay", "pagar"], ["in cash?", "en efectivo"]], near: ["Can I pay by card?", "Do you take cash?"], replies: [["S\u00ed, claro", "Yes, of course"], ["Solo tarjeta", "Card only"], ["Un momento", "One moment"]], replies2: [["Solo tarjeta", "Card only"], ["¿Tiene cambio?", "Do you have change?"], ["Sí, claro", "Yes, of course"]] } ] },
        /* TABLE SENTENCES (chat 10/27, SHIPPED v545): fourteen sentences in seven frames; Para mí is the table's own frame (a statement, not an
           ask; the real "I'll have" in Spain). Two of chat's lines used pescado, a profile-keyed allergen word, so Code swapped them (chat's own flag):
           the fish tapa → una tapa para dos; Para mí, el pescado → Para mí, pan con tomate (tomate a cognate; Catalonia's own dish). */
        { id: "sent-table", sentences: true, noSplit: true, dietPart: { min: 3, title: "Your table lines", line: "Your own lines for the table: saying what you can't eat, and asking what is in the dish." }, parts: { id2: "sent-table-p2", one: { line: "How to get a table, read the menu, and order for yourself and for the table.", examples: ["¿Hay?", "Para mí", "Para compartir", "Queremos", "mesa", "la carta"] }, two: { line: "How to ask for another, say what is missing, and get the check.", examples: ["¿Me puede traer?", "otro", "Falta", "tenedor", "botella", "la cuenta"] } }, place: "At the table", topic: "Sentences by place", title: "Table sentences", line: "How to get a table, order for yourself and for the table, and ask for what you need.", examples: ["¿Hay?", "Para mí", "Para compartir", "¿Puedo?", "mesa", "la carta"],
          items: [
          { frame: "hay", es: "Buenas noches. ¿Hay mesa fuera para cuatro?", en: "Good evening. Is there a table outside for four?", hint: [["Good evening.", "buenas noches"], ["Is there", "hay"], ["a table", "mesa"], ["outside", "fuera"], ["for four?", "para cuatro"]], near: ["Good evening. Is there a table inside for four?", "Good evening. Do you have a table outside for two?"], replies: [["Sí, pase", "Yes, come in"], ["Fuera no, dentro sí", "Not outside. Inside, yes"], ["Veinte minutos", "Twenty minutes"]] },
          { part: 2, frame: "hay", es: "¿Hay pan para la mesa?", en: "Is there bread for the table?", hint: [["Is there", "hay"], ["bread", "pan"], ["for the table?", "para la mesa"]], near: ["Do you have bread for the table?", "Is there bread to go?"], replies: [["Sí, hay", "Yes, there is"], ["No hay", "There isn't"], ["Un momento", "One moment"]], replies2: [["Sí, ¿para cuántos?", "Yes, for how many?"], ["Vale, ya lo traigo", "Okay, I'll bring it now"], ["No hay", "There isn't"]] },   // chat 11/20 on Tom's ear: Sí, ahora is unsourced and Tom heard vale all week; the vale form took its seat (shipped v639)
          { ex: ["gluten", "carta"], frame: "hay", keyed: "gluten", es: "¿Hay algo sin gluten en la carta?", en: "Is there anything gluten-free on the menu?", hint: [["Is there", "hay"], ["anything", "algo"], ["gluten-free", "sin gluten"], ["on the menu?", "en la carta"]], near: ["Do you have anything gluten-free?", "Is there anything without meat on the menu?"], replies: [["Sí, hay", "Yes, there is"], ["No hay", "There isn't"], ["Un momento", "One moment"]], replies2: [["Sí, dos platos", "Yes, two dishes"], ["Sí, está marcado", "Yes, it's marked"], ["No hay", "There isn't"]] },
          { frame: "hay", tid: "l-carta", profile: { needs: "lactose_free" }, es: "¿Hay algo sin lactosa en la carta?", en: "Is there anything lactose-free on the menu?", hint: [["Is there", "hay"], ["anything", "algo"], ["lactose-free", "sin lactosa"], ["on the menu?", "en la carta"]], near: ["Do you have anything lactose-free?", "Is there anything gluten-free on the menu?"], replies: [["Sí, dos platos", "Yes, two dishes"], ["Sí, está marcado", "Yes, it's marked"], ["No hay", "There isn't"]] },
          { frame: "hay", tid: "v-carta", profile: { needs: "vegetarian" }, es: "¿Hay algo vegetariano en la carta?", en: "Is there anything vegetarian on the menu?", hint: [["Is there", "hay"], ["anything", "algo"], ["vegetarian", "vegetariano"], ["on the menu?", "en la carta"]], near: ["Do you have anything vegetarian?", "Is there anything gluten-free on the menu?"], replies: [["Sí, dos platos", "Yes, two dishes"], ["Sí, está marcado", "Yes, it's marked"], ["No hay", "There isn't"]] },
          { frame: "me puede traer", es: "¿Me puede traer la carta, por favor?", en: "Could you bring me the menu, please?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["the menu,", "la carta"], ["please?", "por favor"]], near: ["Could you bring me the check, please?", "Can I see the menu, please?"], replies: [["Claro", "Of course"], ["Ahora mismo", "Right away"], ["Aquí tiene", "Here you go"]], replies2: [["¿En inglés?", "In English?"], ["Vale, un segundo", "Okay, one second"], ["Aquí tiene", "Here you go"]] },   // chat 11/20 on Tom's ear: Sí, ahora is unsourced and Tom heard vale all week; the vale form took its seat (shipped v639)
          /* ASKING FOR ANOTHER (Tom's notes 2, 3, 19, 20; chat 11/20d, SHIPPED v645 as "trip-table-another"): otro is a fill inside ¿Me puede traer?, taught with one
             card of the word (no slot). The frame tag "otro" is for the composer only (as pago and falta): a play serves three sentences of a tag, and under the
             ask's own tag the card could lead the plate line and three of the six lines went unplayed (found 11/21). Every reply is chat's, unsourced, for Tom's ear. */
          { card: true, part: 2, frame: "otro", es: "otro", en: "another", wrong: "the same", words: [["otro", "another"]], contextEs: "¿Me puede traer otro tenedor?", contextEn: "Could you bring me another fork?", note: "Otro goes with el words and otra with la words: otro tenedor, otra botella. It never takes un in front: otro, not un otro." },
          { part: 2, frame: "otro", es: "¿Me puede traer otro tenedor?", en: "Could you bring me another fork?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["another fork?", "otro tenedor"]], near: ["Could you bring me another knife?", "Could you bring me a plate?"], replies: [["Vale, ya le traigo otro", "Okay, I'll bring you another"], ["¿Se ha caído?", "Did it fall?"], ["Un momento", "One moment"]] },
          { part: 2, frame: "otro", es: "¿Me puede traer otro vaso?", en: "Could you bring me another glass?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["another glass?", "otro vaso"]], near: ["Could you bring me another bottle?", "Could you bring me a glass of wine?"], replies: [["Vale, ¿para el agua?", "Okay, for the water?"], ["¿Con hielo?", "With ice?"], ["Ahora mismo", "Right away"]] },
          { part: 2, frame: "otro", es: "¿Me puede traer otra botella de agua?", en: "Could you bring me another bottle of water?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["another bottle", "otra botella"], ["of water?", "de agua"]], near: ["Could you bring me another glass of water?", "Could you bring me a bottle of wine?"], replies: [["¿Con gas o sin gas?", "Sparkling or still?"], ["¿Grande o pequeña?", "Large or small?"], ["Vale, enseguida", "Okay, right away"]] },
          { part: 2, frame: "me puede traer", es: "¿Me puede traer la carta otra vez?", en: "Could you bring me the menu again?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["the menu", "la carta"], ["again?", "otra vez"]], near: ["Could you bring me the check?", "Could you bring me another menu?"], replies: [["¿Para el postre?", "For dessert?"], ["Aquí tiene", "Here you go"], ["Vale", "Okay"]] },
          { part: 2, frame: "me puede traer", es: "¿Me puede traer un plato para el pan?", en: "Could you bring me a plate for the bread?", hint: [["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["a plate", "un plato"], ["for the bread?", "para el pan"]], near: ["Could you bring me bread for the table?", "Do you have a plate for the bread?"], replies: [["Claro", "Of course"], ["Ahora mismo", "Right away"], ["Un momento", "One moment"]], replies2: [["¿Un plato? Vale", "A plate? Okay"], ["Sí, ¿uno o dos?", "Yes, one or two?"], ["Claro", "Of course"]] },
          { part: 2, frame: "me puede traer", es: "Perdón. ¿Me puede traer la cuenta?", en: "Excuse me. Could you bring me the check?", hint: [["Excuse me.", "perdón"], ["Could you", "puede"], ["bring", "traer"], ["me", "me"], ["the check?", "la cuenta"]], near: ["Excuse me. Could you bring me the menu?", "Excuse me. Can I pay the check?"], replies: [["Ahora mismo", "Right away"], ["Claro", "Of course"], ["Un momento", "One moment"]], replies2: [["¿Juntos o separados?", "Together or separate?"], ["¿Con tarjeta o en efectivo?", "Card or cash?"], ["Ahora mismo", "Right away"]] },
          /* SOMETHING IS MISSING FROM THE TABLE (Tom's note 10 in his own words, chat 11/20d): one glass brought for two; the knife never came. Falta gets
             a card that leads its two lines (the frame tag is for the composer). "Another glass?" is deliberately not a near miss: it means nearly the same. */
          { card: true, part: 2, frame: "falta", es: "Falta un vaso", en: "A glass is missing", wrong: "A glass is dirty", words: [["Falta", "is missing"], ["un vaso", "a glass"]], contextEs: "Perdón, falta un vaso.", contextEn: "Excuse me, a glass is missing.", note: "Falta means is missing. Say it first, then the thing: Falta un cuchillo." },
          { part: 2, frame: "falta", es: "Perdón, falta un vaso.", en: "Excuse me, a glass is missing.", hint: [["Excuse me,", "perdón"], ["a glass", "un vaso"], ["is missing.", "falta"]], near: ["Excuse me, a fork is missing.", "Excuse me, is there a glass?"], replies: [["Perdón, ya lo traigo", "Sorry, I'm bringing it now"], ["¿Cuántos faltan?", "How many are missing?"], ["Vale, un segundo", "Okay, one second"]] },
          { part: 2, frame: "falta", es: "Perdón, falta un cuchillo.", en: "Excuse me, a knife is missing.", hint: [["Excuse me,", "perdón"], ["a knife", "un cuchillo"], ["is missing.", "falta"]], near: ["Excuse me, a fork is missing.", "Excuse me, the knife is for me."], replies: [["¿Solo el cuchillo?", "Just the knife?"], ["Vale, perdón", "Okay, sorry"], ["Ahora mismo", "Right away"]] },
          /* MISSING FROM THE ORDER (Tom 11/24: flagging what is missing is a different job from ordering a new one; chat 11/24c, SHIPPED v653 as "trip-table-end"):
             the two lines above cover what is laid on the table, this one the order. Chat's wording and replies, unsourced, for Tom's ear; his to cut on play. */
          { part: 2, frame: "falta", es: "Perdón, falta una copa de vino.", en: "Excuse me, a glass of wine is missing.", hint: [["Excuse me,", "perdón"], ["a glass of wine", "una copa de vino"], ["is missing.", "falta"]], near: ["Excuse me, another glass of wine.", "Excuse me, a glass of water is missing."], replies: [["Perdón, ya la traigo", "Sorry, I'll bring it now"], ["Un momento, lo miro", "One moment, I'll check"], ["¿Tinto o blanco?", "Red or white?"]] },
          /* DONE, AND THE PLATE (Tom's notes 21, 26; chat 11/23b, SHIPPED v653 as "trip-table-end"): one said line. The dessert-menu question is owed on the first play (Tom's note 11).
             THE CARD (Tom asked 11/24; chat 11/24 amends its own "no card"): a fixed line that belongs to no frame gets a card, like Está bien así. A phrase, never a tense:
             nothing here says "this is the past". The card carries the note the line had; the tag `terminado` is for the composer only (the card leads its one line). */
          { card: true, part: 2, frame: "terminado", es: "Ya he terminado", en: "I'm finished", wrong: "I'm ready to order", words: [["Ya", "already"], ["he terminado", "I have finished"]], contextEs: "Ya he terminado, gracias.", contextEn: "I'm finished, thank you.", note: "The waiter asks it first as ¿Ha terminado? For the whole table, say Ya hemos terminado." },
          { part: 2, ctag: "terminado", es: "Ya he terminado, gracias.", en: "I'm finished, thank you.", hint: [["I'm finished,", "ya he terminado"], ["thank you.", "gracias"]], near: ["I'm ready to order, thank you.", "I'm still eating, thank you."], replies: [["Vale, le retiro el plato", "Okay, I'll take your plate"], ["¿Le traigo la carta de postres?", "Shall I bring you the dessert menu?"], ["¿Un café?", "A coffee?"]], owe: "¿Le traigo la carta de postres?" },
          /* THE TABLE'S PLACE FRAME: Para mí, ___ gets its card at the top of the session (Tom 10/27), like ¿Me pone? at the Counter */
          { card: true, es: "Para mí, ___", en: "For me, ___", wrong: "To go, ___", words: [["Para", "for"], ["mí", "me"]], contextEs: "Para mí, una copa de vino.", contextEn: "For me, a glass of wine.", note: "The Spain way to order in a restaurant. When the waiter comes round, each person says Para mí and then the dish, no verb." },
          { frame: "para mi", es: "Para mí, pan con tomate.", en: "For me, bread with tomato.", hint: [["For me,", "para mí"], ["bread", "pan"], ["with tomato.", "con tomate"]], near: ["For me, bread with cheese.", "I want bread with tomato to go."], replies: [["Muy bien", "Very good"], ["¿Y de beber?", "And to drink?"], ["Marchando", "Coming right up"]], replies2: [["Muy bien", "Very good"], ["¿Y de beber?", "And to drink?"], ["¿Con jamón?", "With ham?"]] },
          { frame: "para mi", es: "Para mí, una copa de vino.", en: "For me, a glass of wine.", hint: [["For me,", "para mí"], ["a glass", "una copa"], ["of wine.", "de vino"]], near: ["For me, a beer.", "Could you bring me a glass of wine?"], replies: [["Muy bien", "Very good"], ["Ahora mismo", "Right away"], ["¿Algo más?", "Anything else?"]], replies2: [["Muy bien", "Very good"], ["¿Tinto o blanco?", "Red or white?"], ["¿Algo más?", "Anything else?"]] },
          /* TRIP NOTES, BATCH 3 (Tom's notes 12, 18, 25; chat 11/20, SHIPPED v639 as "trip-table-order"): ordering for the table. Para compartir is a SECOND card beside
             Para mí (the same Para, another fill; also the menu's heading). The near misses are the frame's other fills. Two of the croquetas replies are what
             Tom heard on the trip (one portion or two; it comes with three, shall I make it four); ¿Media o entera? is chat's, kept on Tom's word. */
          { card: true, frame: "para compartir", es: "Para compartir", en: "To share", wrong: "For me", words: [["Para", "to"], ["compartir", "share"]], contextEs: "Para compartir, pan con tomate.", contextEn: "To share, bread with tomato.", note: "The same Para as Para mí, now for the whole table. It is also a heading on menus: the plates under Para compartir are the ones made for sharing." },
          { frame: "para compartir", es: "Para compartir, pan con tomate.", en: "To share, bread with tomato.", hint: [["To share,", "para compartir"], ["bread", "pan"], ["with tomato.", "con tomate"]], near: ["For me, bread with tomato.", "To go, bread with tomato."], replies: [["Muy bien", "Very good"], ["¿Para cuántos?", "For how many?"], ["¿Algo más?", "Anything else?"]] },
          { frame: "para compartir", es: "Para compartir, las croquetas y una ensalada.", en: "To share, the croquettes and a salad.", hint: [["To share,", "para compartir"], ["the croquettes", "las croquetas"], ["and", "y"], ["a salad.", "una ensalada"]], near: ["For me, the croquettes and a salad.", "To share, the croquettes and bread."], replies: [["¿Una ración o dos?", "One portion or two?"], ["Vienen tres. ¿Les pongo cuatro?", "It comes with three. Shall I make it four?"], ["¿Media o entera?", "A half portion or a full one?"]], note: "A ración is one portion for the table, and a media ración is half of one. When it comes in pieces, the waiter may offer one each: Vienen tres. ¿Les pongo cuatro?" },
          /* TRIP NOTES, BATCH 2b (chat 11/18, under "trip-celiac"): the allergy lines, written ONCE as templates and filled by the engine from allergySlots for
             the learner's own allergies. {es} the slot word, {a} its form after alergia, {en} its English, {other} the near miss's allergen,
             {allA} / {allEn} every allergy the learner has. each = one item per allergen; all = one item naming all; first = the primary only.
             One ¿Lleva ___? card per learner (llevaCard: the first dietary answer). The declaring line HAS a card: chat ruled none on Code's wrong
             report that The asks, Part 2 teaches it; it does not, and alergia is a new word. Frame tags are for the composer. */
          { card: true, frame: "tengo alergia", tid: "a-tengo", allergy: "first", es: "Tengo alergia {a}", en: "I'm allergic to {en}", wrong: "I don't like {en}", words: [["Tengo alergia", "I'm allergic"], ["{a}", "to {en}"]], contextEs: "Tengo alergia {a}.", contextEn: "I'm allergic to {en}.", note: "Word for word, I have allergy to {en}. Everyone says it the same way, whoever is speaking." },   // the card shows the FIRST allergy (with three it read as a sentence, chat 11/19); the sentence under it names them all
          { ex: "Tengo alergia", exLead: true, frame: "tengo alergia", tid: "a-tengo", allergy: "all", es: "Tengo alergia {allA}.", en: "I'm allergic to {allEn}.", hint: [["I'm allergic", "tengo alergia"], ["to {allEn}.", "{allA}"]], near: ["I'm allergic to {other}.", "I want the {en}."], replies: [["Gracias por avisar", "Thanks for telling me"], ["¿Alguna alergia más?", "Any other allergies?"], ["Le traigo la carta de alérgenos", "I'll bring you the allergen menu"]] },
          { card: true, frame: "lleva", tid: "a-lleva", llevaCard: "allergy", allergy: "first", es: "¿Lleva {es}?", en: "Does it have {en}?", wrong: "Do you have {en}?", words: [["Lleva", "does it have"], ["{es}", "{en}"]], contextEs: "Perdón, ¿lleva {es}?", contextEn: "Excuse me, does it have {en}?", note: "Llevar means to carry, as in para llevar. A dish carries its ingredients, so ¿Lleva {es}? asks if the dish has {en}." },
          { ex: "¿Lleva?", frame: "lleva", tid: "a-lleva", allergy: "each", cap: { staged: "three-to-a-tag", n: 3 }, slotNote: true, es: "¿Lleva {es}?", en: "Does it have {en}?", hint: [["Does it have", "lleva"], ["{en}?", "{es}"]], near: ["Does it have {other}?", "Do you have anything without {en}?"], replies: [["No, no lleva", "No, it doesn't"], ["Sí, lleva", "Yes, it does"], ["Lo pregunto en cocina", "I'll ask the kitchen"]] },
          /* TRIP NOTES, BATCH 2 (Tom's note 14, chat 11/17, SHIPPED v634 as "trip-celiac"): the gluten lines, profile-keyed. Both groups (gluten-free and celiac)
             get ¿Lleva gluten? with its card and No puedo comer gluten; celiac alone gets the line and the kitchen question. The frame tag lleva is
             for the composer (a fixed question, not a taught frame). Written in the -o form; `forms: "celiac"` swaps by the adjective answer. */
          { card: true, frame: "lleva", tid: "g-lleva", llevaCard: "gluten", profile: { needs: ["gluten_free", "celiac"] }, es: "¿Lleva gluten?", en: "Does it have gluten?", wrong: "Do you have gluten?", words: [["Lleva", "does it have"], ["gluten", "gluten"]], contextEs: "Perdón, ¿lleva gluten?", contextEn: "Excuse me, does it have gluten?", note: "Llevar means to carry, as in para llevar. A dish carries its ingredients, so ¿Lleva gluten? asks if the dish has gluten." },
          { ex: "¿Lleva?", frame: "lleva", tid: "g-lleva", profile: { needs: ["gluten_free", "celiac"] }, es: "¿Lleva gluten?", en: "Does it have gluten?", hint: [["Does it have", "lleva"], ["gluten?", "gluten"]], near: ["Does it have meat?", "Do you have gluten-free bread?"], replies: [["No, no lleva", "No, it doesn't"], ["Sí, lleva", "Yes, it does"], ["Lo pregunto en cocina", "I'll ask the kitchen"]], note: "Rebozado is battered and empanado is breaded. Both mean flour." },
          { ex: "No puedo", exLead: true, frame: "puedo", tid: "g-puedo", profile: { needs: "gluten_free" }, forms: "celiac", es: "No puedo comer gluten.", en: "I can't eat gluten.", hint: [["I can't", "no puedo"], ["eat", "comer"], ["gluten.", "gluten"]], near: ["I can't eat meat.", "I want gluten-free bread."], replies: [["Tenemos carta sin gluten", "We have a gluten-free menu"], ["¿Es celíaco?", "Are you celiac?"], ["Vale, lo digo en cocina", "Okay, I'll tell the kitchen"]] },
          { ex: "Soy celíaco", exLead: true, frame: "tiene", tid: "c-carta", profile: { needs: "celiac" }, forms: "celiac", variants: ["Soy celiaco. ¿Tiene carta sin gluten?"], es: "Soy celíaco. ¿Tiene carta sin gluten?", en: "I'm celiac. Do you have a gluten-free menu?", hint: [["I'm celiac.", "soy celíaco"], ["Do you have", "tiene"], ["a menu", "carta"], ["gluten-free?", "sin gluten"]], near: ["I'm celiac. Do you have gluten-free bread?", "I'm vegetarian. Do you have a menu?"], replies: [["Sí, aquí tiene", "Yes, here you go"], ["No, pero le ayudo", "No, but I'll help you"], ["Lo pregunto en cocina", "I'll ask the kitchen"]] },
          { ex: "carta de alérgenos", frame: "tiene", tid: "a-carta", profile: { anyAllergy: true }, es: "¿Tiene carta de alérgenos?", en: "Do you have an allergen menu?", hint: [["Do you have", "tiene"], ["an allergen", "de alérgenos"], ["menu?", "carta"]], near: ["Do you have a gluten-free menu?", "Could you bring me the menu?"], replies: [["Sí, aquí tiene", "Yes, here you go"], ["Está en el código QR", "It's on the QR code"], ["No, pero le digo", "No, but I'll tell you"]], note: "By law a Spanish restaurant has to be able to tell you which listed allergens are in each dish. Some print it, some just tell you." },   // the allergies' sweep: a document, not a guess
          { ex: "¿Hay?", frame: "hay", tid: "c-cruzada", profile: { needs: "celiac", anyAllergy: true }, swap: { staged: "three-to-a-tag", ctag: "freidora" }, es: "¿Hay contaminación cruzada?", en: "Is there cross-contamination?", hint: [["Is there", "hay"], ["cross-contamination?", "contaminación cruzada"]], near: ["Is there an allergen menu?", "Is there a separate fryer?"], replies: [["No, lo hacemos aparte", "No, we make it separately"], ["No lo puedo garantizar", "I can't guarantee it"], ["Lo pregunto en cocina", "I'll ask the kitchen"]], note: "This is the set phrase in Spain, used by restaurants and patient associations alike. If you hear No lo puedo garantizar, they cannot promise the dish is safe." },   // chat 11/19: ONE kitchen question, unslotted, for celiac and every allergy (trazas retired as table speech)
          { ex: "freidora", frame: "freidora", tid: "k-freidora", profile: { needs: "celiac", allergies: ["fish", "shellfish"] }, es: "¿La freidora es compartida?", en: "Is the fryer shared?", hint: [["Is", "es"], ["the fryer", "la freidora"], ["shared?", "compartida"]], near: ["Is the fryer separate?", "Is the grill shared?"], replies: [["Sí, es la misma", "Yes, it's the same one"], ["No, tenemos una exclusiva", "No, we have a dedicated one"], ["Lo pregunto en cocina", "I'll ask the kitchen"]], note: "Compartida is shared. The answer you want is No, with exclusiva, a fryer used for nothing else, or aparte, separate." },   // chat 11/20: compartida is the common word (Tom asks it this way); Sí is the warning, as on ¿Lleva? and ¿Hay contaminación cruzada?. The frame tag is for the composer
          /* vegetarian (chat 11/18): the same treatment; forms by the adjective answer (neutral or unset drops "Soy vegetariano.") */
          { card: true, frame: "lleva", tid: "v-lleva", llevaCard: "vegetarian", profile: { needs: "vegetarian" }, es: "¿Lleva carne?", en: "Does it have meat?", wrong: "Do you have meat?", words: [["Lleva", "does it have"], ["carne", "meat"]], contextEs: "Perdón, ¿lleva carne?", contextEn: "Excuse me, does it have meat?", note: "Llevar means to carry, as in para llevar. A dish carries its ingredients, so ¿Lleva carne? asks if the dish has meat." },
          { ex: "¿Lleva?", frame: "lleva", tid: "v-lleva", profile: { needs: "vegetarian" }, es: "¿Lleva carne?", en: "Does it have meat?", hint: [["Does it have", "lleva"], ["meat?", "carne"]], near: ["Does it have fish?", "Do you have anything without meat?"], replies: [["No, no lleva", "No, it doesn't"], ["Sí, lleva jamón", "Yes, it has ham"], ["Lo pregunto en cocina", "I'll ask the kitchen"]], note: "Jamón is ham and atún is tuna. Neither is always counted as carne, so ask for them by name." },
          { ex: "Soy vegetariano", exLead: true, frame: "no como", tid: "v-como", profile: { needs: "vegetarian" }, forms: "vegetarian", es: "Soy vegetariano. No como carne ni pescado.", en: "I'm vegetarian. I don't eat meat or fish.", hint: [["I'm vegetarian.", "soy vegetariano"], ["I don't eat", "no como"], ["meat", "carne"], ["or fish.", "ni pescado"]], near: ["I'm vegetarian. I don't eat meat or egg.", "I'm celiac. I can't eat gluten."], replies: [["Tenemos platos vegetarianos", "We have vegetarian dishes"], ["¿Y huevo?", "And egg?"], ["Vale, lo digo en cocina", "Okay, I'll tell the kitchen"]] },
          /* QUEREMOS (chat 11/20, under "trip-table-order"): the two Quiero lines above were already orders for the table said as "I"; they convert. The agua
             line keeps its sentence in the plural and its SHIPPED reply set (chat: keep the shipped set where it differs). "Quiero una tapa para dos." retires. */
          { card: true, frame: "queremos", es: "Queremos", en: "We want", wrong: "I want", words: [["Queremos", "we want"]], contextEs: "Queremos agua para la mesa.", contextEn: "We want water for the table.", note: "Quiero is I want. Queremos is we want: the same ask, said for the table. The waiter's side of it is ¿Quiere? to one of you and ¿Quieren? to the table." },   /* the waiter's side (Tom asked 11/24, chat 11/24): quieren is heard, never said, so it gets a sentence here and no card */
          { frame: "queremos", es: "Queremos agua sin gas para la mesa, por favor.", en: "We want still water for the table, please.", hint: [["We want", "queremos"], ["still water", "agua sin gas"], ["for the table,", "para la mesa"], ["please.", "por favor"]], near: ["I want still water, please.", "We want sparkling water for the table, please."], replies: [["¿Una o dos?", "One or two?"], ["Vale, perfecto", "Okay, perfect"], ["Marchando", "Coming right up"]] },
          { frame: "queremos", es: "Queremos dos copas de vino.", en: "We want two glasses of wine.", hint: [["We want", "queremos"], ["two glasses", "dos copas"], ["of wine.", "de vino"]], near: ["I want a glass of wine.", "We want two beers."], replies: [["¿Tinto o blanco?", "Red or white?"], ["¿Rioja o Ribera?", "Rioja or Ribera?"], ["Muy bien", "Very good"]], note: "Rioja and Ribera are the two red wine regions nearly every bar pours. Asked ¿Rioja o Ribera?, either answer gets you a glass of red." },   // chat 11/20c: the classic bar question, sourced; ¿De la casa? had no source as the waiter's line
          { frame: "tiene", es: "¿Tiene la carta en inglés?", en: "Do you have the menu in English?", hint: [["Do you have", "tiene"], ["the menu", "la carta"], ["in English?", "en inglés"]], near: ["Is there a menu in English?", "Could you bring me the menu?"], replies: [["Sí, un momento", "Yes, one moment"], ["No, lo siento", "No, sorry"], ["Aquí tiene", "Here you go"]], replies2: [["Sí, un momento", "Yes, one moment"], ["No, solo en español", "No, only in Spanish"], ["Sí, aquí tiene", "Yes, here you go"]] },
          { frame: "tiene", es: "¿Tiene carta de vinos?", en: "Do you have a wine list?", hint: [["Do you have", "tiene"], ["a wine", "de vinos"], ["list?", "carta"]], near: ["Do you have an English menu?", "Do you have a glass of wine?"], replies: [["Está en la carta", "It's on the menu"], ["Solo tinto y blanco", "Only red and white"], ["Sí, un segundo", "Yes, one second"]] },   // Tom's note 20, chat 11/20d: no new word (la carta de vinos is two met words and de); Part 1
          { ex: "pan", frame: "tiene", keyed: "gluten", es: "¿Tiene pan sin gluten?", en: "Do you have gluten-free bread?", hint: [["Do you have", "tiene"], ["bread", "pan"], ["gluten-free?", "sin gluten"]], near: ["Is there gluten-free bread?", "Do you have bread for the table?"], replies: [["Sí, claro", "Yes, of course"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["No, solo normal", "No, only regular"], ["Sí, ¿uno o dos?", "Yes, one or two?"], ["Sí, claro", "Yes, of course"]] },
          /* THE DESSERT CARRIER (chat 11/23b, SHIPPED v653 as "trip-table-end"): by the 11/19 rule a gluten line and a lactose line, nothing for allergies or
             vegetarian. Last in Your table lines, under a composer-only tag so they never crowd ¿Tiene? in the row. */
          { part: 2, frame: "tiene", ctag: "postre", tid: "g-postre", profile: { needs: ["gluten_free", "celiac"] }, es: "¿Tiene postres sin gluten?", en: "Do you have gluten-free desserts?", hint: [["Do you have", "tiene"], ["desserts", "postres"], ["gluten-free?", "sin gluten"]], near: ["Do you have gluten-free beer?", "Do you have a dessert menu?"], replies: [["Sí, el flan", "Yes, the flan"], ["Solo la fruta", "Only the fruit"], ["Lo pregunto en cocina", "I'll ask in the kitchen"]] },
          { part: 2, frame: "tiene", ctag: "postre", tid: "l-postre", profile: { needs: "lactose_free" }, es: "¿Tiene postres sin lactosa?", en: "Do you have lactose-free desserts?", hint: [["Do you have", "tiene"], ["desserts", "postres"], ["lactose-free?", "sin lactosa"]], near: ["Do you have lactose-free milk?", "Do you have a dessert menu?"], replies: [["Sí, el sorbete", "Yes, the sorbet"], ["Solo la fruta", "Only the fruit"], ["No, todos llevan leche", "No, they all have milk"]] },
          { frame: "tiene", es: "¿Tiene agua con gas?", en: "Do you have sparkling water?", hint: [["Do you have", "tiene"], ["sparkling water?", "agua con gas"]], near: ["Do you have still water?", "Is there sparkling water?"], replies: [["Sí, claro", "Yes, of course"], ["Solo sin gas", "Only still"], ["Aquí tiene", "Here you go"]], replies2: [["Solo sin gas", "Only still"], ["Sí, ¿una o dos?", "Yes, one or two?"], ["Sí, claro", "Yes, of course"]] },
          /* no ¿Puedo? at the Table (Tom 10/28): in Spain the card terminal comes to the table, so nobody asks whether they can pay there */
          { frame: "puedo", tid: "le-pedir", swap: { staged: "le-pedir", es: "Perdón, ¿le puedo pedir?", en: "Excuse me, can I order from you?", hint: [["Excuse me,", "perdón"], ["can I", "puedo"], ["order", "pedir"], ["from you?", "le"]], note: "Le is you: it asks this waiter if they are the one who takes orders. Pedir is to order, and also to ask for." }, es: "Perdón, ¿puedo pedir?", en: "Excuse me, can I order?", hint: [["Excuse me,", "perdón"], ["can I", "puedo"], ["order?", "pedir"]], near: ["Excuse me, can I pay?", "Excuse me, could you bring me the menu?"], replies: [["Sí, dígame", "Yes, go ahead"], ["Ahora viene mi compañero", "My colleague is coming"], ["Un momento", "One moment"]], note: "Pedir is to order, and also to ask for. When a waiter is ready for you, you may hear ¿Les tomo nota?: shall I take your order?" },   // Tom's note 18, chat 11/20: built from attested pieces, not sourced as a set phrase
          { part: 2, frame: "donde esta", es: "Perdón. ¿Dónde está el baño?", en: "Excuse me. Where is the bathroom?", hint: [["Excuse me.", "perdón"], ["Where is", "dónde está"], ["the bathroom?", "el baño"]], near: ["Excuse me. Is there a bathroom?", "Excuse me. Where is the exit?"], replies: [["Al final, a la derecha", "At the end, on the right"], ["Todo recto", "Straight ahead"], ["Ocupado", "Occupied"]], replies2: [["Al final, a la izquierda", "At the end, on the left"], ["Abajo", "Downstairs"], ["Ocupado", "Occupied"]] }
        ] },
        /* STREET, SHOP, HELP, PAYING (chat 10/28, STAGED sentences-3): four place sessions in the Table's shape; place frames with cards: ¿Está ___? (Street,
           reused by Shop and Paying), esto (Shop), Llame a ___ (Help), ¿Me cobra? (Paying). Code's deviation: ¿Puedo pagar con tarjeta? (Shop) and
           ¿Puedo pagar en efectivo? (Paying) are out, the Counter already owns both lines (one phrase, one item, one history). */
        /* NUMBERS IN CHAPTER 2 (chat 11/23, re-cut 11/29: docs/rulings-1129b-numbers-recut.md; STAGED "prices-hour"): four ear sessions on the keypad, one
           between two places, never two in a row. THE RULE THE RE-CUT SET: a new word is never first practised inside a new structure. So the eleven
           new number words are met plain, in Numbers past ten, and the two Prices parts and The hour build only on words already met.
           A number session here is word-shaped (`numbers`), never a sentence session: the engine builds it as chapter 1's are built. `set` is the set
           card, `lean` the pairs the reps lean on (chat's list), `board` the said hour against the printed one. The six new tens and five new teens
           are `price: true`: chapter 1's Numbers never draw them. A later session names them by `es` alone and gets the same item. */
        { id: "num-past-ten", staged: "prices-hour", numbers: "past", noSplit: true, noDerivedDone: true, topic: "Core numbers", title: "Numbers past ten", line: "The tens and the teens, and the pairs that sound alike.",
          set: { title: "Past ten: the tens and the teens.", line: "Eleven to fifteen have their own words. The tens end in -nta." },
          together: [[60, 70], [40, 50]],   // heard back to back when the tens are met (cincuenta is owned; it sits beside cuarenta)
          lean: [[13, 30], [14, 40], [15, 50], [2, 12], [3, 13], [60, 70]],   // the pairs that sound alike: one of each is heard, last
          items: [
          { es: "treinta", num: 30, en: "thirty", tags: ["numbers"], price: true }, { es: "cuarenta", num: 40, en: "forty", tags: ["numbers"], price: true },
          { es: "sesenta", num: 60, en: "sixty", tags: ["numbers"], price: true }, { es: "setenta", num: 70, en: "seventy", tags: ["numbers"], price: true }, { es: "ochenta", num: 80, en: "eighty", tags: ["numbers"], price: true }, { es: "noventa", num: 90, en: "ninety", tags: ["numbers"], price: true },
          { es: "once", num: 11, en: "eleven", tags: ["numbers"], price: true }, { es: "doce", num: 12, en: "twelve", tags: ["numbers"], price: true }, { es: "trece", num: 13, en: "thirteen", tags: ["numbers"], price: true }, { es: "catorce", num: 14, en: "fourteen", tags: ["numbers"], price: true }, { es: "quince", num: 15, en: "fifteen", tags: ["numbers"], price: true } ] },
        { id: "sent-street", sentences: true, noSplit: true, place: "On the street", topic: "Sentences by place", title: "Street sentences", line: "How to ask the way, hear the answer, and get where you are going.", examples: ["¿Dónde está?", "¿Está?", "¿Hay?", "metro", "cerca", "taxi"],
          items: [
          { frame: "donde esta", es: "Perdón. ¿Dónde está el metro?", en: "Excuse me. Where is the metro?", hint: [["Excuse me.", "perdón"], ["Where is", "dónde está"], ["the metro?", "el metro"]], near: ["Excuse me. Is there a metro?", "Excuse me. Where is the train station?"], replies: [["A la derecha", "On the right"], ["Todo recto", "Straight ahead"], ["Al final, a la izquierda", "At the end, on the left"]] },
          { frame: "donde esta", es: "¿Dónde está la estación?", en: "Where is the train station?", hint: [["Where is", "dónde está"], ["the train station?", "la estación"]], near: ["Where is the metro?", "Is the train station far?"], replies: [["Todo recto", "Straight ahead"], ["A la izquierda", "On the left"], ["Lejos. En taxi", "Far. By taxi"]], replies2: [["Todo recto, diez minutos", "Straight ahead, ten minutes"], ["Lejos. En metro", "Far. By metro"], ["A la izquierda", "On the left"]] },
          { frame: "donde esta", es: "¿Dónde está la entrada del metro?", en: "Where is the metro entrance?", hint: [["Where is", "dónde está"], ["the entrance", "la entrada"], ["of the metro?", "del metro"]], near: ["Where is the metro exit?", "Is there a metro entrance?"], replies: [["A la izquierda", "On the left"], ["Al final, a la derecha", "At the end, on the right"], ["Cerca. Todo recto", "Close. Straight ahead"]], replies2: [["A la izquierda", "On the left"], ["En la plaza", "In the square"], ["Cerca. Todo recto", "Close. Straight ahead"]] },
          { card: true, es: "¿Está ___?", en: "Is it ___?", wrong: "Where is ___?", words: [["Está", "is it"]], contextEs: "¿Está lejos?", contextEn: "Is it far?", note: "The street's question. Está plus one word you already know: lejos, cerca, abierto, cerrado, libre. They answer with the word alone: Sí, lejos. No, cerca." },   // chat 11/7: the last line rewritten (Tom could not read "comes back as the same word")
          { frame: "esta", es: "¿Está lejos la estación?", en: "Is the train station far?", hint: [["Is", "está"], ["far", "lejos"], ["the train station?", "la estación"]], near: ["Is the train station close?", "Where is the train station?"], replies: [["No, muy cerca", "No, very close"], ["Sí, lejos", "Yes, far"], ["Veinte minutos", "Twenty minutes"]], note: "With está, the far or near comes right after it, and the place goes last: ¿Está lejos la estación?" },
          { frame: "esta", es: "¿Está cerca el hotel?", en: "Is the hotel close?", hint: [["Is", "está"], ["close", "cerca"], ["the hotel?", "el hotel"]], near: ["Is the hotel far?", "Is there a hotel close by?"], replies: [["Sí, muy cerca", "Yes, very close"], ["No, lejos", "No, far"], ["Todo recto, cinco minutos", "Straight ahead, five minutes"]], replies2: [["Sí, muy cerca", "Yes, very close"], ["No, en taxi", "No, by taxi"], ["Todo recto, cinco minutos", "Straight ahead, five minutes"]] },
          { frame: "esta", es: "¿Está libre?", en: "Are you free?", hint: [["Are you", "está"], ["free?", "libre"]], near: ["Are you taken?", "Is it far?"], replies: [["Sí, pase", "Yes, get in"], ["No, ocupado", "No, taken"], ["Un momento", "One moment"]], replies2: [["Sí, pase", "Yes, get in"], ["No, ocupado", "No, taken"], ["¿A dónde?", "Where to?"]] },
          { frame: "hay", es: "¿Hay una farmacia cerca?", en: "Is there a pharmacy close by?", hint: [["Is there", "hay"], ["a pharmacy", "una farmacia"], ["close by?", "cerca"]], near: ["Where is the pharmacy?", "Is there a pharmacy far from here?"], replies: [["Sí, muy cerca", "Yes, very close"], ["No, lejos", "No, far"], ["Al final, a la derecha", "At the end, on the right"]], replies2: [["Sí, en la plaza", "Yes, in the square"], ["Al final, a la derecha", "At the end, on the right"], ["No, lejos", "No, far"]], note: "With hay, the thing comes right after it, and the near goes last: ¿Hay una farmacia cerca?" },
          { frame: "hay", es: "¿Hay un baño cerca?", en: "Is there a bathroom close by?", hint: [["Is there", "hay"], ["a bathroom", "un baño"], ["close by?", "cerca"]], near: ["Where is the bathroom?", "Is there a bathroom in the hotel?"], replies: [["Sí, en el hotel", "Yes, in the hotel"], ["No hay", "There isn't"], ["Sí, en la estación", "Yes, in the train station"]] },
          { frame: "hay", es: "¿Hay taxis en la estación?", en: "Are there taxis at the train station?", hint: [["Are there", "hay"], ["taxis", "taxis"], ["at the train station?", "en la estación"]], near: ["Are there taxis at the hotel?", "Is there a metro at the train station?"], replies: [["Sí, hay", "Yes, there are"], ["No hay", "There aren't"], ["Sí, a la salida", "Yes, at the exit"]], replies2: [["Sí, a la salida", "Yes, at the exit"], ["No, en la plaza", "No, in the square"], ["No hay", "There isn't"]] },
          { frame: "cuanto cuesta", es: "¿Cuánto cuesta el taxi al hotel?", en: "How much is the taxi to the hotel?", hint: [["How much is", "cuánto cuesta"], ["the taxi", "el taxi"], ["to the hotel?", "al hotel"]], near: ["How much is the taxi to the train station?", "Is the hotel far by taxi?"], replies: [["Son veinte", "That's twenty"], ["Son diez", "That's ten"], ["Son cincuenta", "That's fifty"]] },
          { frame: "tiene", es: "¿Tiene un mapa del metro?", en: "Do you have a metro map?", hint: [["Do you have", "tiene"], ["a map", "un mapa"], ["of the metro?", "del metro"]], near: ["Is there a metro map?", "Do you have a map of the city?"], replies: [["Sí, aquí tiene", "Yes, here you go"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["Sí, aquí tiene", "Yes, here you go"], ["En la estación, sí", "At the station, yes"], ["No, lo siento", "No, sorry"]] },
        ] },
        { id: "num-prices-1", staged: "prices-hour", numbers: "prices", part: 1, noSplit: true, noDerivedDone: true, topic: "Core numbers", title: "Prices you'll hear \u00b7 Part 1", line: "A price is said once and then it's gone.",
          set: { title: "How a price is built.", examples: [["35", "treinta y cinco"], ["3,50", "tres con cincuenta"], ["3,50", "tres euros con cincuenta"]], line: "Y joins a number. Con starts the cents. Euros, when you hear it, comes before con." },   // an intro card of examples only: every word on it is already met (chat 11/29)
          lean: [[3, 30], [4, 40], [5, 50], [8, 80], [9, 90]],   // a unit and its ten, joined: treinta y tres
          items: [
          { es: "veinte" }, { es: "treinta" }, { es: "cuarenta" }, { es: "cincuenta" }, { es: "sesenta" }, { es: "setenta" }, { es: "ochenta" }, { es: "noventa" } ] },
        { id: "sent-shop", sentences: true, noSplit: true, place: "In the shop", topic: "Sentences by place", title: "Shop sentences", line: "How to point, ask the price, and know when the door is open.", examples: ["esto", "¿Cuánto cuesta?", "¿Está?", "abierto", "domingo", "tarjeta"],
          items: [
          { card: true, es: "esto", en: "this", wrong: "that", words: [["esto", "this"]], contextEs: "Quiero esto.", contextEn: "I want this.", note: "Point at it. Esto plus a finger buys almost anything." },
          { frame: "cuanto cuesta", es: "¿Cuánto cuesta esto?", en: "How much is this?", hint: [["How much is", "cuánto cuesta"], ["this?", "esto"]], near: ["Do you have this?", "How much is the map?"], replies: [["Son diez", "That's ten"], ["Son veinte", "That's twenty"], ["Son cinco", "That's five"]], replies2: [["Son veinte", "That's twenty"], ["Son dos con cincuenta", "That's two fifty"], ["Son diez", "That's ten"]] },
          { frame: "cuanto cuesta", es: "¿Cuánto cuesta el mapa?", en: "How much is the map?", hint: [["How much is", "cuánto cuesta"], ["the map?", "el mapa"]], near: ["How much is this?", "Do you have a map?"], replies: [["Son cinco", "That's five"], ["Son diez", "That's ten"], ["Son dos", "That's two"]], replies2: [["Son dos", "That's two"], ["Son tres", "That's three"], ["Son cinco", "That's five"]] },
          { frame: "cuanto cuesta", es: "¿Cuánto cuesta el chocolate?", en: "How much is the chocolate?", hint: [["How much is", "cuánto cuesta"], ["the chocolate?", "el chocolate"]], near: ["Is there chocolate?", "How much are the croissants?"], replies: [["Son tres", "That's three"], ["Son cinco", "That's five"], ["Son diez", "That's ten"]], replies2: [["Son tres", "That's three"], ["Son cuatro", "That's four"], ["Son diez", "That's ten"]] },
          { frame: "quiero", es: "Quiero esto, por favor.", en: "I want this, please.", hint: [["I want", "quiero"], ["this,", "esto"], ["please.", "por favor"]], near: ["How much is this, please?", "I want two, please."], replies: [["Muy bien", "Very good"], ["¿Algo más?", "Anything else?"], ["Son diez", "That's ten"]], replies2: [["Muy bien", "Very good"], ["¿Bolsa?", "A bag?"], ["¿Algo más?", "Anything else?"]] },
          { frame: "quiero", es: "Quiero dos croissants para llevar.", en: "I want two croissants to go.", hint: [["I want", "quiero"], ["two croissants", "dos croissants"], ["to go.", "para llevar"]], near: ["I want two croissants to eat here.", "Are there two croissants?"], replies: [["Marchando", "Coming right up"], ["¿Algo más?", "Anything else?"], ["Aquí tiene", "Here you go"]], replies2: [["¿Dos? Vale", "Two? Okay"], ["Son cuatro", "That's four"], ["Aquí tiene", "Here you go"]] },
          { frame: "tiene", tid: "g-galletas", profile: { needs: ["gluten_free", "celiac"] }, es: "¿Tiene galletas sin gluten?", en: "Do you have gluten-free cookies?", hint: [["Do you have", "tiene"], ["cookies", "galletas"], ["gluten-free?", "sin gluten"]], near: ["Do you have gluten-free bread?", "How much are the cookies?"], replies: [["Sí, al fondo", "Yes, at the back"], ["Solo estas", "Only these"], ["No nos quedan", "We're out"]] },   // chat 11/19: chocolate is usually gluten-free already (Tom); galletas is a free-from shelf staple
          { frame: "tiene", tid: "l-galletas", profile: { needs: "lactose_free" }, es: "¿Tiene galletas sin lactosa?", en: "Do you have lactose-free cookies?", hint: [["Do you have", "tiene"], ["cookies", "galletas"], ["lactose-free?", "sin lactosa"]], near: ["Do you have lactose-free milk?", "How much are the cookies?"], replies: [["Sí, al fondo", "Yes, at the back"], ["Solo estas", "Only these"], ["No nos quedan", "We're out"]] },
          { frame: "tiene", es: "¿Tiene esto en inglés?", en: "Do you have this in English?", hint: [["Do you have", "tiene"], ["this", "esto"], ["in English?", "en inglés"]], near: ["Is there one in English?", "Do you have the map in English?"], replies: [["Sí, un momento", "Yes, one moment"], ["No, lo siento", "No, sorry"], ["Aquí tiene", "Here you go"]], replies2: [["Sí, un momento", "Yes, one moment"], ["No, solo en español", "No, only in Spanish"], ["Aquí tiene", "Here you go"]] },
          { frame: "esta", es: "¿Está abierto el domingo?", en: "Is it open on Sunday?", hint: [["Is it open", "está abierto"], ["on Sunday?", "el domingo"]], near: ["Is it closed on Sunday?", "Is it open on Saturday?"], replies: [["Sí, abierto", "Yes, open"], ["No, cerrado", "No, closed"], ["El domingo no, el sábado sí", "Not Sunday. Saturday, yes"]] },
          { frame: "esta", es: "¿Está cerrado el lunes?", en: "Is it closed on Monday?", hint: [["Is it closed", "está cerrado"], ["on Monday?", "el lunes"]], near: ["Is it open on Monday?", "Is it closed on Tuesday?"], replies: [["Sí, cerrado", "Yes, closed"], ["No, abierto", "No, open"], ["Cerrado el domingo", "Closed on Sunday"]] },
          { frame: "esta", es: "Perdón. ¿Está abierto?", en: "Excuse me. Is it open?", hint: [["Excuse me.", "perdón"], ["Is it open?", "está abierto"]], near: ["Excuse me. Is it closed?", "Excuse me. Is it free?"], replies: [["Sí, pase", "Yes, come in"], ["No, cerrado", "No, closed"], ["Un momento", "One moment"]], replies2: [["Sí, pase", "Yes, come in"], ["No, cerrado", "No, closed"], ["Cinco minutos", "Five minutes"]] },
          /* ¿A QUÉ HORA ___? IS NOT HERE (chat 11/29, docs/rulings-1129-hour.md): the card and its two opening-hours lines (cierra; abre la farmacia)
             were cut before they shipped, on Tom's word: opening hours are on the phone. The frame waits for batch 6 (the pick-up time with a driver). */
          { frame: "puedo", es: "¿Puedo pagar con tarjeta aquí?", en: "Can I pay by card here?", hint: [["Can I", "puedo"], ["pay", "pagar"], ["by card", "con tarjeta"], ["here?", "aquí"]], near: ["Can I pay in cash here?", "Do you take cards?"], replies: [["Solo efectivo", "Cash only"], ["Mínimo diez", "Ten minimum"], ["Sí, claro", "Yes, of course"]] }
        ] },
        { id: "num-hour", staged: "prices-hour", numbers: "hour", noSplit: true, noDerivedDone: true, topic: "Core numbers", title: "The hour", line: "The hours and the half hours, as you will be told them.",
          set: { title: "The hour, as it is said.", line: "Doors print 17:00. People say a las cinco." },
          lean: [[1, 11], [2, 12], [6, 7]],
          board: [["a la una", "13:00"], ["a las dos", "14:00"], ["a las cinco", "17:00"], ["a las ocho y media", "20:30"], ["a las nueve y media", "9:30"], ["a las diez", "10:00"]],
          boardEnd: "Every time, matched to how it is said.",
          items: [
          { es: "uno" }, { es: "dos" }, { es: "tres" }, { es: "cuatro" }, { es: "cinco" }, { es: "seis" }, { es: "siete" }, { es: "ocho" }, { es: "nueve" }, { es: "diez" }, { es: "once" }, { es: "doce" },
          { es: "y media", en: "half past", tags: ["numbers"], half: true } ] },   // chat 11/29: y media is a tracked word, the one new thing The hour teaches; a half-hour rep records against it. The gloss is Code's draft (ledger)
        { id: "sent-help", sentences: true, noSplit: true, place: "When you need help", topic: "Sentences by place", title: "Help sentences", line: "How to get help, a doctor, or the police, and say you do not understand.", examples: ["Necesito", "Llame a", "¿Dónde está?", "ayuda", "médico", "farmacia"],
          items: [
          { frame: "necesito", es: "Necesito ayuda, por favor.", en: "I need help, please.", hint: [["I need", "necesito"], ["help,", "ayuda"], ["please.", "por favor"]], near: ["I need a doctor, please.", "Is there help, please?"], replies: [["Sí, claro", "Yes, of course"], ["Un momento", "One moment"], ["Ahora mismo", "Right away"]], replies2: [["¿Qué pasa?", "What's wrong?"], ["Sí, dígame", "Yes, go ahead"], ["Ahora mismo", "Right away"]] },
          { frame: "necesito", es: "Necesito un médico. Urgente.", en: "I need a doctor. Urgent.", hint: [["I need", "necesito"], ["a doctor.", "un médico"], ["Urgent.", "urgente"]], near: ["I need the hospital. Urgent.", "Is there a doctor? Urgent."], replies: [["Ahora mismo", "Right away"], ["Un momento", "One moment"], ["El hospital, todo recto", "The hospital, straight ahead"]], replies2: [["Llame al 112", "Call 112"], ["El hospital, todo recto", "The hospital, straight ahead"], ["Ahora mismo", "Right away"]] },
          { frame: "necesito", es: "Necesito la policía.", en: "I need the police.", hint: [["I need", "necesito"], ["the police.", "la policía"]], near: ["Where is the police?", "I need a doctor."], replies: [["Ahora mismo", "Right away"], ["Al final, a la derecha", "At the end, on the right"], ["Un momento", "One moment"]], replies2: [["Llame al 112", "Call 112"], ["En la estación", "At the station"], ["Ahora mismo", "Right away"]] },
          { until: "three-to-a-tag", frame: "necesito", es: "Necesito un hospital, por favor.", en: "I need a hospital, please.", hint: [["I need", "necesito"], ["a hospital,", "un hospital"], ["please.", "por favor"]], near: ["I need a pharmacy, please.", "Is the hospital close?"], replies: [["Todo recto", "Straight ahead"], ["Lejos. En taxi", "Far. By taxi"], ["Ahora mismo", "Right away"]], replies2: [["¿Es urgente?", "Is it urgent?"], ["Todo recto, cinco minutos", "Straight ahead, five minutes"], ["Lejos. En taxi", "Far. By taxi"]] },
          { card: true, es: "Llame a ___", en: "Call ___", wrong: "I need ___", words: [["Llame", "call"], ["a", "to"]], contextEs: "Llame a la policía.", contextEn: "Call the police.", note: "The one thing you ask a stranger to do for you. In Spain, 112 reaches the police, an ambulance, and the fire service." },
          { frame: "llame a", es: "Llame a la policía, por favor.", en: "Call the police, please.", hint: [["Call", "llame a"], ["the police,", "la policía"], ["please.", "por favor"]], near: ["Call a doctor, please.", "Where is the police?"], replies: [["Ahora mismo", "Right away"], ["Sí, claro", "Yes, of course"], ["Un momento", "One moment"]], replies2: [["¿Qué pasa?", "What's wrong?"], ["Vale, ya llamo", "Okay, I'm calling now"], ["Ahora mismo", "Right away"]] },   // chat 11/20: Vale, ahora goes with Sí, ahora (shipped v639 with the Table's batch, though the line is Help's)
          { frame: "llame a", es: "Llame a un médico. Es una emergencia.", en: "Call a doctor. It's an emergency.", hint: [["Call", "llame a"], ["a doctor.", "un médico"], ["It's an emergency.", "es una emergencia"]], near: ["Call the police. It's an emergency.", "I need a doctor. It's urgent."], replies: [["Ahora mismo", "Right away"], ["Sí, un momento", "Yes, one moment"], ["Claro", "Of course"]], replies2: [["Llame al 112", "Call 112"], ["¿Dónde está?", "Where is he?"], ["Ahora mismo", "Right away"]] },
          { frame: "donde esta", es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?", hint: [["Where is", "dónde está"], ["the pharmacy?", "la farmacia"]], near: ["Is there a pharmacy?", "Where is the hospital?"], replies: [["A la derecha", "On the right"], ["Al final", "At the end"], ["Cerrada. El hospital, todo recto", "Closed. The hospital, straight ahead"]] },
          { frame: "donde esta", es: "¿Dónde está el hospital?", en: "Where is the hospital?", hint: [["Where is", "dónde está"], ["the hospital?", "el hospital"]], near: ["Where is the pharmacy?", "Is the hospital far?"], replies: [["Todo recto", "Straight ahead"], ["Lejos. En taxi", "Far. By taxi"], ["A la izquierda", "On the left"]], replies2: [["Lejos. En taxi", "Far. By taxi"], ["Todo recto, diez minutos", "Straight ahead, ten minutes"], ["A la izquierda, cerca", "On the left, close"]] },
          { frame: "donde esta", es: "¿Dónde está la policía?", en: "Where is the police?", hint: [["Where is", "dónde está"], ["the police?", "la policía"]], near: ["I need the police.", "Where is the hospital?"], replies: [["Al final, a la derecha", "At the end, on the right"], ["Cerca. Todo recto", "Close. Straight ahead"], ["En la estación", "In the train station"]] },
          { frame: "hay", es: "¿Hay un hospital cerca?", en: "Is there a hospital close by?", hint: [["Is there", "hay"], ["a hospital", "un hospital"], ["close by?", "cerca"]], near: ["Where is the hospital?", "Is there a pharmacy close by?"], replies: [["Sí, muy cerca", "Yes, very close"], ["No, lejos", "No, far"], ["Sí, a la derecha", "Yes, on the right"]], replies2: [["Sí, muy cerca", "Yes, very close"], ["No, en taxi", "No, by taxi"], ["Sí, a la derecha", "Yes, on the right"]] },
          { frame: "no entiendo", es: "Perdón. No entiendo.", en: "Sorry. I don't understand.", hint: [["Sorry.", "perdón"], ["I don't understand.", "no entiendo"]], near: ["Sorry. I don't speak English.", "Sorry. One moment."], replies: [["Un momento", "One moment"], ["¿Inglés?", "English?"], ["Vale", "Okay"]] },
          { frame: "no entiendo", es: "No entiendo. ¿Inglés, por favor?", en: "I don't understand. English, please?", hint: [["I don't understand.", "no entiendo"], ["English,", "inglés"], ["please?", "por favor"]], near: ["I don't understand. Slower, please?", "Do you understand English?"], replies: [["Sí, un momento", "Yes, one moment"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["Sí, un momento", "Yes, one moment"], ["No, solo español", "No, only Spanish"], ["Un poco", "A little"]] } ] },
        { id: "num-prices-2", staged: "prices-hour", numbers: "prices", part: 2, noSplit: true, noDerivedDone: true, topic: "Core numbers", title: "Prices you'll hear \u00b7 Part 2", line: "The harder prices: the teens, the twenties, and the short way people say them.",
          notes: { drop: "Con is often dropped. Doce cincuenta is still 12,50.", hundred: "Cien alone is 100. With a number after it, it is ciento: ciento veinte." },   // no intro card, like chapter 1's second Numbers session: its forms are met by ear (chat 11/29)
          items: [
          { es: "once" }, { es: "doce" }, { es: "trece" }, { es: "catorce" }, { es: "quince" } ] },
        { id: "sent-paying", sentences: true, noSplit: true, place: "Paying", topic: "Sentences by place", title: "Paying sentences", line: "How to find where you pay, ask for the check, and handle the change.", examples: ["¿Me cobra?", "¿Puedo?", "¿Tiene?", "la cuenta", "efectivo", "el cambio"],
          items: [
          { card: true, es: "¿Me cobra?", en: "Will you charge me?", words: [["Me", "me"], ["cobra", "will you charge"]], contextEs: "¿Me cobra, por favor?", contextEn: "Will you charge me, please?", note: "The everyday way to pay at a bar or counter: not the check, just will you charge me. Said at the bar, the barman adds it up on the spot." },
          { frame: "me cobra", es: "¿Me cobra, por favor?", en: "Will you charge me, please?", hint: [["Will you charge", "cobra"], ["me,", "me"], ["please?", "por favor"]], near: ["Could you bring me the check, please?", "Can I pay by card, please?"], replies: [["Ahora mismo", "Right away"], ["Son diez", "That's ten"], ["Un momento", "One moment"]], replies2: [["¿Juntos o separados?", "Together or separate?"], ["¿Tarjeta o efectivo?", "Card or cash?"], ["Ahora mismo", "Right away"]] },
          { frame: "me cobra", es: "¿Me cobra el café?", en: "Will you charge me for the coffee?", hint: [["Will you charge", "cobra"], ["me", "me"], ["for the coffee?", "el café"]], near: ["Will you charge me for the beer?", "How much is the coffee?"], replies: [["Son dos", "That's two"], ["Ahora mismo", "Right away"], ["¿Algo más?", "Anything else?"]], replies2: [["Son dos", "That's two"], ["¿Solo el café?", "Just the coffee?"], ["Ahora mismo", "Right away"]] },
          { frame: "me cobra", es: "¿Me cobra las dos cañas?", en: "Will you charge me for the two beers?", hint: [["Will you charge", "cobra"], ["me", "me"], ["for the two beers?", "las dos cañas"]], near: ["Will you charge me for the two coffees?", "I want two beers."], replies: [["Son cinco", "That's five"], ["Ahora mismo", "Right away"], ["Un momento", "One moment"]], replies2: [["Son cuatro", "That's four"], ["¿Y la tapa?", "And the tapa?"], ["Ahora mismo", "Right away"]] },
          /* TRIP NOTES, BATCH 1 (Tom's notes 13 and 22, chat 11/16, SHIPPED v636 as "trip-paying"): where you pay. pago is a new word, so it gets a card; the
             frame tag is for the composer (a fixed line, like Está bien así, not a taught frame). REVISED 11/20 (chat, on Tom's play): "at the front" is en caja and the learner SAYS it. */
          { card: true, frame: "pago", es: "¿Pago aquí?", en: "Do I pay here?", words: [["Pago", "do I pay"], ["aquí", "here"]], contextEs: "¿Pago aquí o en caja?", contextEn: "Do I pay here or at the register?", note: "Aquí is wherever you are when you ask: from your table, it means the table. The other answer is en caja, at the register." },
          { frame: "pago", es: "¿Pago aquí?", en: "Do I pay here?", hint: [["Do I pay", "pago"], ["here?", "aquí"]], near: ["Do I pay now?", "Do I pay at the register?"], replies: [["Sí, aquí", "Yes, here"], ["No, en caja", "No, at the register"], ["En la barra", "At the bar"]] },
          { frame: "pago", es: "¿Pago aquí o en caja?", en: "Do I pay here or at the register?", hint: [["Do I pay", "pago"], ["here", "aquí"], ["or", "o"], ["at the register?", "en caja"]], near: ["Do I pay here or at the bar?", "Can I pay by card at the register?"], replies: [["En caja, por favor", "At the register, please"], ["Aquí mismo", "Right here"], ["Donde quiera", "Wherever you like"]] },   // chat 11/20 (corrects 11/16): Tom's "front" is la caja; pagar en caja is the set phrase, no article. Said: pago, caja. Heard only: la barra, mismo, donde quiera
          { frame: "quiero", es: "Quiero la cuenta, por favor.", en: "I want the check, please.", hint: [["I want", "quiero"], ["the check,", "la cuenta"], ["please.", "por favor"]], near: ["I want the menu, please.", "Could you bring me the check?"], replies: [["Ahora mismo", "Right away"], ["Claro", "Of course"], ["Un momento", "One moment"]], replies2: [["¿Juntos o separados?", "Together or separate?"], ["¿Todo bien?", "How was everything?"], ["Ahora mismo", "Right away"]] },
          { frame: "puedo", es: "¿Puedo pagar la cuenta con tarjeta?", en: "Can I pay the check by card?", hint: [["Can I", "puedo"], ["pay", "pagar"], ["the check", "la cuenta"], ["by card?", "con tarjeta"]], near: ["Can I pay the check in cash?", "Could you bring me the check?"], replies: [["Sí, claro", "Yes, of course"], ["Solo efectivo", "Cash only"], ["Ahora mismo", "Right away"]], replies2: [["Sí, claro", "Yes, of course"], ["Solo efectivo", "Cash only"], ["Sí. ¿Quiere copia?", "Yes. Do you want a copy?"]], owe: "Sí. ¿Quiere copia?", note: "After the card goes through you will hear ¿Quiere copia?: do you want the receipt copy. No, gracias is the usual answer; Sí, por favor gets you the slip." },   // the copy (Tom's note 13, chat 11/16): heard, never said; owed on the first play
          { frame: "tiene", es: "¿Tiene cambio de cincuenta?", en: "Do you have change for fifty?", hint: [["Do you have", "tiene"], ["change", "cambio"], ["for fifty?", "de cincuenta"]], near: ["Do you have change for twenty?", "Is there change for fifty?"], replies: [["Sí, claro", "Yes, of course"], ["No, lo siento", "No, sorry"], ["Un momento", "One moment"]], replies2: [["De cincuenta no", "Not for fifty"], ["¿No tiene veinte?", "Don't you have a twenty?"], ["Sí, claro", "Yes, of course"]] },
          { frame: "tiene", es: "¿Tiene cambio de cien?", en: "Do you have change for a hundred?", hint: [["Do you have", "tiene"], ["change", "cambio"], ["for a hundred?", "de cien"]], near: ["Do you have change for fifty?", "Can I pay with a hundred?"], replies: [["No, lo siento", "No, sorry"], ["Sí, un momento", "Yes, one moment"], ["Solo tarjeta", "Card only"]], replies2: [["Sí, un momento", "Yes, one moment"], ["¿No tiene cincuenta?", "Don't you have a fifty?"], ["No, lo siento", "No, sorry"]] },
          /* THE TOTAL (Tom 11/20, chat 11/20, SHIPPED v636 as "trip-paying"): the two menu-price lines (la copa de vino, la tapa) left; what a diner does ask at the till is the total.
             No card: cuánto is met in the ask, todo in todo recto, es rides the hint. The frame tag is for the composer only. ¿Cuánto cuesta ___? keeps the taxi and the Shop. */
          { frame: "cuanto es", es: "¿Cuánto es?", en: "How much is it?", hint: [["How much", "cuánto"], ["is it?", "es"]], near: ["How much is the coffee?", "Will you charge me?"], replies: [["Son diez", "That's ten"], ["Son veinte", "That's twenty"], ["Un momento, lo miro", "One moment, I'll check"]], swap: { staged: "prices-hour", replies: [["Son doce con cincuenta", "That's twelve fifty"], ["Son veintitrés", "That's twenty-three"], ["Un momento, lo miro", "One moment, I'll check"]] }, note: "Cuesta asks the price of one thing. Es asks for your total." },   // chat 11/23 F: a reply may speak only numbers its seat has met; Paying sits after both Prices parts
          { frame: "cuanto es", es: "¿Cuánto es todo, por favor?", en: "How much is everything, please?", hint: [["How much is", "cuánto es"], ["everything,", "todo"], ["please?", "por favor"]], near: ["How much is the coffee, please?", "Is everything okay?"], replies: [["Son cincuenta", "That's fifty"], ["¿Juntos o separados?", "Together or separate?"], ["Son veinte", "That's twenty"]], swap: { staged: "prices-hour", replies: [["Son cuarenta y seis con ochenta", "That's forty-six eighty"], ["¿Juntos o separados?", "Together or separate?"], ["Son sesenta y cuatro", "That's sixty-four"]] } },
          { frame: "esta", es: "¿Está la propina en la cuenta?", en: "Is the tip on the check?", hint: [["Is", "está"], ["the tip", "la propina"], ["on the check?", "en la cuenta"]], near: ["Is the tip in cash?", "Is the check for the table?"], replies: [["No, no está", "No, it isn't"], ["Sí, está", "Yes, it is"], ["No hay propina", "There's no tip"]] },
          { card: true, id: "spain:esta-bien-asi-card", es: "Está bien así.", en: "That's fine as it is.", wrong: "That's not right.", words: [["Está bien", "that's fine"], ["así", "as it is"]], contextEs: "Está bien así.", contextEn: "That's fine as it is.", note: "Said as you hand over the money: the change stays as the tip. Quédese con la vuelta, keep the change, works too." },   // Tom 11/5: a card, like the frame's
          { frame: "esta", es: "Está bien así.", en: "That's fine as it is.", hint: [["That's fine", "está bien"], ["as it is.", "así"]], near: ["Is that fine as it is?", "That's all, thanks."], replies: [["Muchas gracias", "Thanks a lot"], ["Muy amable", "Very kind of you"], ["Hasta luego", "See you"]] } ] },   // chat 11/5b: the card carries the note, so it shows once   // chat 11/5: "El cambio, para la propina." retired (unattested)
    ]
  },
  stockReplies: ["Un momento", "Ahora mismo", "Sí, claro", "No, lo siento", "¿Algo más?", "Aquí tiene", "Marchando", "No hay", "Claro", "Son diez", "Son cinco"],   // the eleven stock replies (chat 11/1): heard once per place through the first sentence that carries one, otherwise offered as a meaning only
  /* THE AGREEMENT FORMS (chat 11/17): an item marked `forms: "celiac"` is written in the -o form; these pairs rewrite it for the -a answer and
     for neutral or unset (who says Tengo celiaquía and hears ¿Es alergia?). Applied across every string of the item by the engine. */
  /* THE ALLERGY SLOTS (chat 11/18): the slot word, its form after alergia, its English, and the other allergen a near miss names. Dairy's note is
     the reason lactosa left the allergy path. */
  allergySlots: {   // `hide`: where it hides, taught as menu words, two at most, only where chat is certain (11/19); it rides the ¿Lleva ___? sentence's note. Peanuts and soy have none: no note beats a weak one
    shellfish: { es: "marisco", a: "al marisco", en: "shellfish", other: "fish", hide: "In rice dishes the stock, caldo or fumet, is often made with shellfish." },
    nuts:      { es: "frutos secos", a: "a los frutos secos", en: "nuts", other: "shellfish", hide: "Romesco and picada are sauces made with nuts." },
    dairy:     { es: "lácteos", a: "a los lácteos", en: "dairy", other: "shellfish", hide: "Sin lactosa is lactose-free, not dairy-free. The words to look for are sin lácteos or sin leche." },
    peanuts:   { es: "cacahuetes", a: "a los cacahuetes", en: "peanuts", other: "shellfish" },
    eggs:      { es: "huevo", a: "al huevo", en: "egg", other: "shellfish", hide: "Alioli means garlic and oil, but it is often made with egg. Ensaladilla, a bar staple, is potato salad in mayonesa." },
    fish:      { es: "pescado", a: "al pescado", en: "fish", other: "shellfish", hide: "Anchoa is anchovy and atún is tuna. Both turn up in olives and salads." },
    soy:       { es: "soja", a: "a la soja", en: "soy", other: "shellfish" } },
  /* the pairs touch ONLY words that describe the learner (Soy celíaco, Soy vegetariano, the ¿Es celíaco? reply), never a word that describes food
     (chat 11/19: the -a learner heard "Tenemos platos vegetarianas"; platos is masculine whoever is listening) */
  agreementForms: { vegetarian: {
    a: [["Soy vegetariano", "Soy vegetariana"], ["soy vegetariano", "soy vegetariana"]],
    neutral: [["Soy vegetariano. No como", "No como"], ["I'm vegetarian. I don't eat", "I don't eat"], ['["I\'m vegetarian.","soy vegetariano"],', ""]] },
   celiac: {
    a: [["celíaco", "celíaca"], ["celiaco", "celiaca"]],
    neutral: [["Soy celíaco", "Tengo celiaquía"], ["soy celíaco", "tengo celiaquía"], ["Soy celiaco", "Tengo celiaquia"], ["I'm celiac", "I have celiac disease"], ["¿Es celíaco?", "¿Es alergia?"], ["Are you celiac?", "Is it an allergy?"]] } },
  glueGloss: {
    "en":   "en means in or on. En la mesa: on the table.",
    "a":    "a means to. It points at where you are going or who gets it.",
    "al":   "al is a + el squashed together: to the.",
    "del":  "del is de + el squashed together: of the, from the.",
    "de":   "de means of or from. Un poco de agua: a little water.",
    "lo":   "lo means it. Use it for a thing you already named.",
    "la":   "la means the. Most -a words take la; el is the other the.",
    "que":  "que means that, or which. It joins two halves of a sentence.",
    "con":  "con means with. Con leche: with milk.",
    "para": "para means for, or in order to. Para dos: for two.",
    "por":  "por means for, by, or through. Por favor: as a favor.",
    "sin":  "sin means without. Sin gluten, sin gas."
  },
  scenes: [
    /* SCENE DATA (authoring source: docs/scenes/*.md, Tom-stamped). Every phrase is PINNED;
       the engine picks the scene (dueMass), never the pieces. Beat types: exchange-understand,
       exchange-number, overheard, overheard-time, grasp-meaning, role-inversion (all: heard line
       -> choices), read-sign (sign card -> choices, no audio) and weld (bare tiles fuse into the
       target sentence; records = the pack item the rep is written to). PROFILE-KEYED beats carry
       when: (skipped cleanly if the intake condition fails) and fill: (filled from the profile). */
    {
      id: "cafe-morning-cafe-paloma", category: "coffee-shop", title: "Café Paloma", img: "cafe", fieldTopic: "coffee",
      label: "SCENE: CAFÉ · MORNING", endLabel: "END SCENE: CAFÉ · MORNING",
      cast: ["Marina", "Pau", "the regular with the crossword"],
      dueMass: ["¿Qué le pongo?", "¿Cuánto cuesta esto?", "Que aproveche", "a las diez de la noche"],
      door: { verse: ["The smell of roasted coffee pulls you through the doorway.", "Caffeine awaits."], cta: "Step in" },
      beats: [
        { type: "exchange-understand", context: "Marina turns to you.", heard: "¿Qué le pongo?",
          prompt: "What did she ask?", choices: ["How are you?", "What'll it be?", "To go?"], answer: "What'll it be?", hint: "She asks. Tap to hear it again" },
        { type: "weld", context: "“Solo efectivo hoy” is clipped to the menu.", cueLabel: "Marina waits", cue: "Ask what the cortado costs",
          tiles: ["cuánto", "cuesta", "un", "cortado"], target: "¿Cuánto cuesta un cortado?", targetEn: "How much is a cortado?", accept: ["¿Cuánto cuesta esto?"], records: "¿Cuánto cuesta esto?" },
        { type: "exchange-number", context: "Marina answers over the grinder.", heard: "Son dos con cincuenta", heardEn: "That's two fifty",
          prompt: "How much?", choices: ["€5.20", "€2.50", "€3.50"], answer: "€2.50" },
        { type: "overheard-time", context: "You take the seat by the window. Pau leans on the counter and asks Marina, “¿Cantas esta noche?”",
          heard: "A las diez, si vienes", heardEn: "At ten, if you come", prompt: "What time did you hear?", choices: ["At two", "At ten", "At twelve"], answer: "At ten", hint: "Her answer. Tap to hear it again" },
        { type: "grasp-meaning", context: "The regular with the crossword nods at your cup and says:", heard: "Que aproveche",
          prompt: "What does it mean?", choices: ["Excuse me", "See you later", "Enjoy it"], answer: "Enjoy it" },
        { type: "weld", context: "Time to settle up and step into the day.", cueLabel: "Catch her eye", cue: "Ask for the check, politely",
          tiles: ["la cuenta", "cuando", "pueda"], target: "La cuenta, cuando pueda", targetEn: "The check, whenever you can", records: null }
      ],
      finale: { line: "Marina calls “hasta mañana” like she means it." }
    },
    {
      id: "restaurant-evening-rosas", category: "restaurant", title: "Rosa's", img: "default", fieldTopic: "Restaurant",
      label: "SCENE: RESTAURANT · EVENING", endLabel: "END SCENE: RESTAURANT · EVENING",
      cast: ["Rosa"],
      dueMass: ["Una mesa para dos, por favor", "¿Qué recomienda?", "Para mí, el filete", "Tirar", "¿Todo bien?", "La cuenta, por favor", "Quédese con el cambio"],
      door: { verse: ["Half the neighborhood is already here.", "Rosa runs the room without writing anything down."], cta: "Step in" },
      beats: [
        { type: "weld", context: "Rosa spots you at the door. Two fingers up.", cueLabel: "She waits", cue: "Ask for a table for two",
          tiles: ["una", "mesa", "para", "dos"], target: "Una mesa para dos", targetEn: "A table for two", accept: ["Una mesa para dos, por favor", "Quiero una mesa para dos"], records: "Una mesa para dos, por favor" },
        { type: "weld", context: "The carta is one laminated page. You close it.", cueLabel: "Rosa is back", cue: "Ask what she recommends",
          tiles: ["qué", "recomienda"], target: "¿Qué recomienda?", targetEn: "What do you recommend?", records: "¿Qué recomienda?" },
        { type: "exchange-understand", context: "She doesn't even glance at the kitchen.", heard: "El filete, sin duda", heardEn: "The steak, no doubt",
          prompt: "What did she recommend?", choices: ["The fish", "The steak", "The chicken"], answer: "The steak" },
        { type: "weld", when: "profile.dietary", fill: "profile.dietary",
          context: "Before she leaves the table. Say it clearly.", cueLabel: "This one matters", cue: "Tell her: allergic to {dietary_en}",
          tiles: ["tengo", "alergia", "{dietary_art}", "{dietary_es}"], target: "Tengo alergia {dietary_frag}", targetEn: "I have an allergy to {dietary_en}", records: "Tengo alergia {dietary_frag}" },
        { type: "weld", context: "She nods once. Decision time.", cueLabel: "Order", cue: "The steak, for you",
          tiles: ["para", "mí", "el", "filete"], target: "Para mí, el filete", targetEn: "For me, the steak", records: "Para mí, el filete" },
        { type: "read-sign", context: "You find the bathroom door at the back.", sign: "TIRAR", prompt: "The door says:", choices: ["Push", "Pull", "Staff only"], answer: "Pull" },
        { type: "exchange-understand", context: "Rosa swings by, one hand on your chair.", heard: "¿Todo bien?",
          prompt: "What did she ask?", choices: ["More bread?", "All good?", "Finished?"], answer: "All good?" },
        { type: "weld", context: "Plates cleared. The room has turned over once.", cueLabel: "Catch her eye", cue: "Ask for the check",
          tiles: ["la", "cuenta", "por", "favor"], target: "La cuenta, por favor", targetEn: "The check, please", records: "La cuenta, por favor" },
        { type: "weld", context: "You pay. The change lands in a small saucer.", cueLabel: "The regular's move", cue: "Tell her to keep it",
          tiles: ["quédese", "con", "el", "cambio"], target: "Quédese con el cambio", targetEn: "Keep the change", records: "Quédese con el cambio" }
      ],
      finale: { line: "Rosa walks you to the door like you've been coming for years." }
    },
    {
      id: "street-afternoon-the-corner", category: "directions", title: "The Corner", img: "default", fieldTopic: "Walking directions",
      label: "SCENE: STREET · AFTERNOON", endLabel: "END SCENE: STREET · AFTERNOON",
      cast: [],
      dueMass: ["Empujar", "Hablo solo un poco de español", "todo recto", "La segunda calle a la derecha", "cerca"],
      door: { verse: ["You step out of the bakery with a bag of bread under your arm.", "A couple with a suitcase is looking at you like you live here."], cta: "Step in" },
      beats: [
        { type: "read-sign", context: "The bakery door swings shut behind you.", sign: "EMPUJAR", prompt: "The door says:", choices: ["Push", "Pull", "Closed"], answer: "Push" },
        { type: "role-inversion", context: "The man pulls the suitcase to a stop.", heard: "Perdone, ¿cómo llego a la plaza?", heardEn: "Excuse me, how do I get to the plaza?",
          prompt: "What does he need?", choices: ["The station", "The plaza", "A taxi"], answer: "The plaza" },
        { type: "weld", context: "You could pretend not to understand. You don't.", cueLabel: "Be honest first", cue: "Tell him you only speak a little Spanish",
          tiles: ["hablo", "solo", "un", "poco", "de", "español"], target: "Hablo solo un poco de español", targetEn: "I only speak a little Spanish", records: "Hablo solo un poco de español" },
        { type: "weld", context: "But you know exactly where it is.", cueLabel: "Point", cue: "Straight ahead",
          tiles: ["todo", "recto"], target: "Todo recto", targetEn: "Straight ahead", records: "todo recto" },
        { type: "weld", context: "Then the turn.", cueLabel: "Now the turn", cue: "The second street on the right",
          tiles: ["la", "segunda", "calle", "a", "la", "derecha"], target: "La segunda calle a la derecha", targetEn: "The second street on the right", records: "La segunda calle a la derecha" },
        { type: "exchange-understand", context: "She checks with you before they commit.", heard: "¿Está cerca?", heardEn: "Is it close?",
          prompt: "What did she ask?", choices: ["Is it open?", "Is it close?", "Is it far?"], answer: "Is it close?" },
        { type: "weld", context: "Five minutes, tops.", cueLabel: "Reassure her", cue: "Yes, very close",
          tiles: ["sí", "muy", "cerca"], target: "Sí, muy cerca", targetEn: "Yes, very close", records: "cerca" },
        { type: "overheard", context: "They set off. Half a block on, she says it to him without turning around.", heard: "¿Ves? Todo recto.", heardEn: "See? Straight ahead.",
          prompt: "What did she say?", choices: ["Hurry up", "See? Straight ahead", "Let's ask again"], answer: "See? Straight ahead" }
      ],
      finale: { line: "For thirty seconds, you were the one who lived here." }
    },
    {
      id: "bar-early-evening-tonis", category: "bar", title: "Toni's Bar", img: "default", fieldTopic: "Restaurant",
      label: "SCENE: BAR · EARLY EVENING", endLabel: "END SCENE: BAR · EARLY EVENING",
      cast: ["Toni", "Marina"],
      dueMass: ["Una caña, por favor", "¡Salud!", "¿Podría recomendarme un plato típico de aquí?", "Caballeros", "¿Me pone otra, cuando pueda?", "¿A qué hora cierra?"],
      door: { verse: ["The place is already loud, and the crowd is a drink or two ahead of you.", "Toni is behind the bar and in no hurry about anything."], cta: "Step in" },
      beats: [
        { type: "weld", context: "Toni catches your eye over three heads.", cueLabel: "Order", cue: "A caña",
          tiles: ["una", "caña", "por", "favor"], target: "Una caña, por favor", targetEn: "A small draft beer, please", records: "Una caña, por favor" },
        { type: "exchange-understand", context: "The glass lands. Toni taps the bar twice.", heard: "¡Salud!",
          prompt: "What did he say?", choices: ["Careful!", "Cheers!", "Cash only"], answer: "Cheers!" },
        { type: "weld", context: "The food menu is scribbled on a mirror. Half of it you can't read.", cueLabel: "Ask", cue: "Recommend me something from here",
          tiles: ["podría", "recomendarme", "un", "plato", "típico", "de", "aquí"], target: "¿Podría recomendarme un plato típico de aquí?", targetEn: "Could you recommend a typical local dish?", records: "¿Podría recomendarme un plato típico de aquí?" },
        { type: "exchange-understand", context: "He doesn't hesitate.", heard: "Una de bravas. No preguntes.", heardEn: "An order of bravas. Don't ask.",
          prompt: "What did he recommend?", choices: ["The croquettes", "The bravas", "The olives"], answer: "The bravas" },
        { type: "overheard", context: "Two stools down, a woman asks Toni over the music if Marina is coming tonight.", heard: "Sí, viene a las diez.", heardEn: "Yes, she's coming at ten.",
          prompt: "What did you hear?", choices: ["She's already left", "She's coming at ten", "She's coming at two"], answer: "She's coming at ten" },
        { type: "overheard", context: "At the far end, a table of four is losing an argument about football.", heard: "¡Otra ronda!", heardEn: "Another round!",
          prompt: "What did you hear?", choices: ["Time to go", "Another round", "The bill, please"], answer: "Another round" },
        { type: "read-sign", context: "You slip past them toward the back.", sign: "CABALLEROS", prompt: "The door says:", choices: ["Women", "Men", "Staff only"], answer: "Men" },
        { type: "weld", context: "You take the last sip. You are not ready to leave, and the night is only getting started.", cueLabel: "The regular's move", cue: "One more, when he can",
          tiles: ["me", "pone", "otra", "cuando", "pueda"], target: "¿Me pone otra, cuando pueda?", targetEn: "Another one, when you get a chance?", records: "¿Me pone otra, cuando pueda?" },
        { type: "weld", context: "It is getting late, or it isn't. Best to know.", cueLabel: "Ask", cue: "What time they close",
          tiles: ["a", "qué", "hora", "cierra"], target: "¿A qué hora cierra?", targetEn: "What time does it close?", records: "¿A qué hora cierra?" },
        { type: "exchange-number", context: "Toni doesn't look at the clock.", heard: "Cerramos a la una.", heardEn: "We close at one.",
          prompt: "What time?", choices: ["At one", "At two", "At ten"], answer: "At one" }
      ],
      finale: { line: "You'll be back at ten. You already know where you're sitting." }
    }
  ]





};

/* =========================================================================
   EXPANSION DATA — allergens + lodging/transport options for onboarding.
   (Conditional transport/lodging lessons now live inline above with `requires`.)
   ========================================================================= */

/* Allergens — used to generate a personalized "Your Allergies" lesson.
   `frag` is the grammatically-correct bit after "Soy alérgico ___". */
const ALLERGENS = [
  { key: "gluten",    en: "gluten",    frag: "al gluten" },
  { key: "nuts",      en: "nuts",      frag: "a los frutos secos" },
  { key: "peanuts",   en: "peanuts",   frag: "a los cacahuetes" },
  { key: "shellfish", en: "shellfish", frag: "al marisco" },
  { key: "dairy",     en: "dairy",     frag: "a los lácteos" },
  { key: "eggs",      en: "eggs",      frag: "al huevo" },
  { key: "fish",      en: "fish",      frag: "al pescado" },
  { key: "soy",       en: "soy",       frag: "a la soja" }
];

const LODGING_OPTIONS = [
  { key: "hotel",  label: "Hotel" },
  { key: "airbnb", label: "Airbnb / apartment" }
];

const TRANSPORT_OPTIONS = [
  { key: "metro", label: "Metro" },
  { key: "train", label: "Train (Renfe / AVE)" },
  { key: "bus",   label: "Bus" },
  { key: "ferry", label: "Ferry / boat" }
];

/* WHAT MUST COME FIRST (chat 12/28, docs/rulings-1228-places.md §2). Pack data: no rule in the engine works it out.
   THE TEST: session A comes before session B if A is where a word the learner has to SAY in B first gets its card. Words that ride a
   hint by rule and words only heard create no requirement. Sounds you'll say and Words you'll hear are never requirements.
   `any` comes before every later session; `sentence` before every sentence session; `by` is the session's own list. A list need not
   repeat what its own entries require: the reader follows the chain. An id the learner's deck does not hold is passed over (the number
   sessions exist only where prices-hour is on).
   Chat's table is here as ruled. The lines marked AUDIT are what the test found beyond it on 12/28 (Code's run over the pack, reported
   in docs/report-1228-requires-audit.md): they are IN, because the test is the rule, and chat may strike any of them. */
const PACK_REQUIRES = {
  spain: {
    any: ["sp0-first-words-1", "sp0-first-words-2"],
    sentence: ["sp0-numbers", "sp0-numbers-ear", "asks-1", "asks-2"],
    by: {
      "sp0-first-words-2": ["sp0-first-words-1"],
      "sp0-numbers-ear": ["sp0-numbers"],
      "w-counter-2": ["w-counter-1"],
      "w-table-2": ["w-table"],
      "asks-2": ["asks-1"],
      "sent-counter": ["w-counter-1", "w-counter-2",
        "w-table", "w-paying"],                       // AUDIT: gas, mesa, dentro (Table words 1); tarjeta, efectivo (Paying words)
      "sent-table": ["w-table", "w-table-2", "w-bathroom",
        "w-counter-1", "w-counter-2"],                // AUDIT: copa (Counter words 1); vino, agua (Counter words 2)
      "sent-table-p2": ["sent-table",
        "w-paying"],                                  // AUDIT: la cuenta (Paying words)
      "sent-table-2": ["sent-table", "sent-table-p2"],
      "sent-street": ["w-street",
        "w-signs", "w-bathroom", "w-paying"],         // AUDIT: entrada, libre (Signs); bano (Bathroom words); cuanto (Paying words)
      "sent-shop": ["w-signs", "w-days",
        "w-paying", "w-counter-2"],                   // AUDIT: cuanto, tarjeta (Paying words); para llevar (Counter words 2)
      "sent-help": ["w-help",
        "w-street"],                                  // the Help row, named by the test: Help words; AUDIT: farmacia, cerca (Street words)
      "sent-paying": ["w-paying", "num-past-ten", "num-prices-1", "num-prices-2",
        "w-counter-1", "w-street"],                   // AUDIT: cafe (Counter words 1); todo (Street words)
      "num-past-ten": ["sp0-numbers", "sp0-numbers-ear"],
      "num-prices-1": ["num-past-ten"],
      "num-hour": ["num-past-ten"],
      "num-prices-2": ["num-prices-1"],
    },
  },
};

if (typeof module !== "undefined") {
  module.exports = { CURRICULUM, ALLERGENS, LODGING_OPTIONS, TRANSPORT_OPTIONS, PACK_REQUIRES };
}
