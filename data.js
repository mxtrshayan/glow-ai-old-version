const makeupDatabase = {

    fair: {
        everyday: {
            morning: {
                face: { foundation: "light beige sheer coverage", concealer: "peach tone under eyes", blush: "soft baby pink on cheeks", highlight: "pearl shimmer on cheekbones", contour: "light taupe along sides", tip: "Keep base light and breathable for day." },
                eyes: { eyeshadow: "soft champagne on lid", eyeliner: "thin brown liner", mascara: "brown mascara", brows: "light feathery strokes in blonde", tip: "Natural brows frame the face softly." },
                lips: { liner: "nude liner", lipstick: "sheer rose tint", gloss: "clear gloss on top", tip: "A sheer tint keeps it effortless." },
                outfit: { dressing: "pastel blue cotton shalwar kameez", dupatta: "white dupatta with light blue border" },
                accessories: { jewellery: "simple silver studs", bag: "white tote bag", sandals: "beige flat sandals" },
                overall_tip: "Less is more for everyday fair skin - keep it dewy and fresh."
            },
            day: {
                face: { foundation: "light ivory with SPF", concealer: "one shade lighter under eyes", blush: "soft peach blush", highlight: "subtle gold highlight", contour: "skip or very light", tip: "SPF foundation is your best friend." },
                eyes: { eyeshadow: "matte champagne on lid", eyeliner: "nude waterline, thin black top", mascara: "black mascara", brows: "lightly filled natural brow", tip: "Open eyes with nude waterline." },
                lips: { liner: "pink nude liner", lipstick: "coral pink matte", gloss: "skip", tip: "Coral brightens fair skin beautifully." },
                outfit: { dressing: "soft yellow lawn suit", dupatta: "matching yellow with white lace" },
                accessories: { jewellery: "gold hoops", bag: "nude crossbody", sandals: "white block heels" },
                overall_tip: "Coral and soft yellows make fair skin glow in daylight."
            },
            evening: {
                face: { foundation: "medium coverage satin", concealer: "brightening under eye", blush: "dusty rose on cheeks", highlight: "gold glow on cheekbones", contour: "soft taupe jaw", tip: "Satin finish catches evening light perfectly." },
                eyes: { eyeshadow: "rose gold shimmer", eyeliner: "thin black with flick", mascara: "volumizing black", brows: "defined with soft arch", tip: "Rose gold pops on fair skin at night." },
                lips: { liner: "rose liner", lipstick: "mauve satin", gloss: "skip", tip: "Mauve is the perfect evening neutral." },
                outfit: { dressing: "dusty rose chiffon kurta", dupatta: "silver grey chiffon dupatta" },
                accessories: { jewellery: "silver jhumkas", bag: "small silver clutch", sandals: "block heels in nude" },
                overall_tip: "Rose and mauve tones are made for fair skin evenings."
            },
            night: {
                face: { foundation: "full coverage porcelain", concealer: "brightening concealer", blush: "bold pink flush", highlight: "blinding pearl highlight", contour: "defined taupe contour", tip: "Full coverage holds through the night." },
                eyes: { eyeshadow: "smoky silver and black", eyeliner: "thick wing liner", mascara: "false lash effect mascara", brows: "bold defined brows", tip: "Go bold - you deserve it at night." },
                lips: { liner: "berry liner", lipstick: "deep berry", gloss: "skip", tip: "Deep berry is dramatic and stunning on fair skin." },
                outfit: { dressing: "black embroidered chiffon dress", dupatta: "black net dupatta with silver work" },
                accessories: { jewellery: "crystal statement necklace", bag: "black clutch", sandals: "black stilettos" },
                overall_tip: "Smoky eyes and deep lips - fair skin handles drama beautifully."
            }
        },
        wedding: {
            morning: {
                face: { foundation: "full coverage bridal base", concealer: "brightening under eyes", blush: "rosy pink cheeks", highlight: "pearl gold glow", contour: "soft sculpt jaw", tip: "Blend well for camera-ready finish." },
                eyes: { eyeshadow: "champagne and rose gold", eyeliner: "winged black kajal", mascara: "dramatic black", brows: "perfectly arched and filled", tip: "Eye primer keeps shadow fresh all day." },
                lips: { liner: "pink liner", lipstick: "rose pink matte", gloss: "clear on center", tip: "Pink lips on fair skin = pure elegance." },
                outfit: { dressing: "pastel pink lehenga or sharara", dupatta: "ivory net dupatta with gota work" },
                accessories: { jewellery: "kundan set with pink stones", bag: "embroidered potli bag", sandals: "gold khussa or heels" },
                overall_tip: "Pastel and pink tones suit fair skin at weddings - look like a dream."
            },
            evening: {
                face: { foundation: "airbrushed full coverage", concealer: "bright under eyes", blush: "deep rose blush", highlight: "intense gold highlight", contour: "sharp jaw and nose contour", tip: "Set with setting spray to last all evening." },
                eyes: { eyeshadow: "burgundy and bronze blend", eyeliner: "thick kohl wing", mascara: "volumizing black", brows: "dramatic defined brows", tip: "Burgundy eyes on fair skin are magical." },
                lips: { liner: "deep rose liner", lipstick: "deep rose satin", gloss: "skip", tip: "Match lips to your blush for cohesion." },
                outfit: { dressing: "deep red or maroon formal lehnga", dupatta: "gold zari dupatta" },
                accessories: { jewellery: "gold polki set", bag: "gold minaudiere", sandals: "gold embellished heels" },
                overall_tip: "Red and gold is a classic bridal combo for fair skin."
            },
            night: {
                face: { foundation: "heavy duty full coverage", concealer: "color corrector then bright", blush: "flushed rose", highlight: "blinding strobe on tops", contour: "full sculpt", tip: "Bake under eyes to prevent creasing." },
                eyes: { eyeshadow: "black smoky with gold inner corner", eyeliner: "double wing kajal", mascara: "false lash effect", brows: "bold carved brows", tip: "Inner gold corner lifts and brightens eyes." },
                lips: { liner: "plum liner", lipstick: "deep plum red", gloss: "skip", tip: "Deep plum is stunning on fair skin." },
                outfit: { dressing: "midnight blue heavy work saree or gown", dupatta: "silver shimmer dupatta" },
                accessories: { jewellery: "diamond or CZ statement set", bag: "silver clutch", sandals: "silver heels" },
                overall_tip: "Midnight blue and silver make fair skin look royal at night events."
            },
            day: {
                face: { foundation: "dewy medium coverage", concealer: "one shade lighter", blush: "peach and pink blush", highlight: "golden glow", contour: "soft definition", tip: "Dewy skin looks gorgeous in daylight photos." },
                eyes: { eyeshadow: "warm peach and copper", eyeliner: "smudged brown pencil", mascara: "black mascara", brows: "soft natural fill", tip: "Warm copper tones suit fair skin at daytime events." },
                lips: { liner: "nude pink liner", lipstick: "peachy pink", gloss: "glossy top coat", tip: "Glossy peach is perfect for day events." },
                outfit: { dressing: "mint green embroidered anarkali", dupatta: "ivory net dupatta" },
                accessories: { jewellery: "pearl and gold set", bag: "ivory clutch", sandals: "nude heels" },
                overall_tip: "Fresh and dewy with warm tones - a perfect daytime wedding look."
            }
        },
        party: {
            evening: {
                face: { foundation: "medium to full coverage", concealer: "bright highlight", blush: "hot pink flush", highlight: "strobe highlight", contour: "defined cheekbones", tip: "Highlighter is your party statement." },
                eyes: { eyeshadow: "rose gold shimmer and black", eyeliner: "sharp wing", mascara: "volumizing black", brows: "bold defined", tip: "Shimmer eyes are a party must." },
                lips: { liner: "pink liner", lipstick: "hot pink satin", gloss: "glossy top", tip: "Bold lips mean you can go lighter on eyes." },
                outfit: { dressing: "hot pink silk or chiffon dress", dupatta: "black net scarf" },
                accessories: { jewellery: "gold chain necklace and hoops", bag: "gold clutch", sandals: "gold stilettos" },
                overall_tip: "Go bold and bright for parties - fair skin handles vibrant colors amazingly."
            },
            night: {
                face: { foundation: "full glam coverage", concealer: "bright", blush: "berry flush", highlight: "blinding highlight", contour: "sharp and defined", tip: "Pack powder for touch-ups." },
                eyes: { eyeshadow: "glittery black smoky eye", eyeliner: "double wing", mascara: "false lash mascara", brows: "sharp and filled", tip: "Glitter inner corner elevates the look." },
                lips: { liner: "red liner", lipstick: "classic red", gloss: "skip", tip: "Red lips on fair skin are iconic." },
                outfit: { dressing: "black backless dress or sequin outfit", dupatta: "skip" },
                accessories: { jewellery: "statement red stone earrings", bag: "black sequin clutch", sandals: "black strappy heels" },
                overall_tip: "Red and black is a timeless combo - perfect for a night party."
            },
            morning: {
                face: { foundation: "light coverage glow", concealer: "under eyes", blush: "peach", highlight: "subtle", contour: "skip", tip: "Keep it fresh for morning events." },
                eyes: { eyeshadow: "shimmer pink", eyeliner: "thin nude liner", mascara: "brown", brows: "light fill", tip: "Pink shimmer is playful and fun." },
                lips: { liner: "nude", lipstick: "light pink", gloss: "clear gloss", tip: "Gloss adds a youthful pop." },
                outfit: { dressing: "pastel lavender suit", dupatta: "white chiffon dupatta" },
                accessories: { jewellery: "small pearl earrings", bag: "lavender tote", sandals: "white flats" },
                overall_tip: "Light and fresh for morning parties - look radiant and glowy."
            },
            day: {
                face: { foundation: "medium coverage matte", concealer: "one shade lighter", blush: "coral", highlight: "champagne", contour: "soft brown", tip: "Matte finish lasts longer during day parties." },
                eyes: { eyeshadow: "copper and bronze", eyeliner: "brown wing", mascara: "black", brows: "defined", tip: "Warm tones photograph beautifully in daylight." },
                lips: { liner: "coral liner", lipstick: "coral matte", gloss: "skip", tip: "Coral is the ultimate daytime party lip." },
                outfit: { dressing: "coral or peach formal kurta", dupatta: "ivory chiffon" },
                accessories: { jewellery: "gold bangles and studs", bag: "gold minibag", sandals: "nude wedges" },
                overall_tip: "Coral and warm tones make fair skin glow at afternoon parties."
            }
        },
        office: {
            morning: {
                face: { foundation: "light coverage SPF tinted", concealer: "under eyes only", blush: "soft peach", highlight: "skip", contour: "skip", tip: "Keep work makeup minimal and polished." },
                eyes: { eyeshadow: "matte taupe", eyeliner: "thin brown pencil", mascara: "brown mascara", brows: "groomed natural", tip: "Matte eye stays put all day." },
                lips: { liner: "nude liner", lipstick: "rosy nude matte", gloss: "skip", tip: "Rosy nude is professional and flattering." },
                outfit: { dressing: "light grey or white formal shalwar suit", dupatta: "grey chiffon" },
                accessories: { jewellery: "small gold studs and watch", bag: "structured tote", sandals: "black block heels" },
                overall_tip: "Professional, polished, and effortless - perfect for the office."
            },
            day: {
                face: { foundation: "medium matte coverage", concealer: "brightening", blush: "soft nude pink", highlight: "subtle satin", contour: "skip", tip: "Set well so it lasts your full shift." },
                eyes: { eyeshadow: "warm neutral matte", eyeliner: "slim black", mascara: "black lengthening", brows: "clean defined", tip: "Neutral eyes are always office-appropriate." },
                lips: { liner: "berry nude liner", lipstick: "berry nude satin", gloss: "skip", tip: "A berry nude reads polished and confident." },
                outfit: { dressing: "navy blue or deep teal formal suit", dupatta: "matching dupatta" },
                accessories: { jewellery: "pearl studs or simple gold", bag: "leather work bag", sandals: "pointed toe heels" },
                overall_tip: "Navy and teal with a berry lip - command the room professionally."
            },
            evening: {
                face: { foundation: "medium coverage refresh", concealer: "under eyes touch-up", blush: "peach-pink blend", highlight: "subtle gold", contour: "very light jaw", tip: "Refresh with setting spray after work." },
                eyes: { eyeshadow: "bronze satin", eyeliner: "extend the line into a small flick", mascara: "black volumizing", brows: "define after work", tip: "Adding bronze takes a day look to after-work glam." },
                lips: { liner: "rose liner", lipstick: "rose satin", gloss: "skip", tip: "A fresh lip transforms a day look instantly." },
                outfit: { dressing: "burnt orange or mustard formal kurta", dupatta: "dark teal dupatta" },
                accessories: { jewellery: "gold statement earrings", bag: "convert to clutch", sandals: "upgrade to heeled sandal" },
                overall_tip: "Small changes - bronze eyes, rose lips, gold earrings - take you from desk to dinner."
            },
            night: {
                face: { foundation: "full coverage long wear", concealer: "full cover", blush: "defined cheek", highlight: "gold pop", contour: "structured jaw", tip: "Full coverage for late office nights." },
                eyes: { eyeshadow: "dark plum or navy", eyeliner: "bold liner", mascara: "false lash mascara", brows: "bold polished", tip: "Dark shadow adds drama to a late night." },
                lips: { liner: "nude liner", lipstick: "nude matte", gloss: "skip", tip: "Balance bold eyes with nude lips." },
                outfit: { dressing: "deep burgundy or forest green suit", dupatta: "dark matching dupatta" },
                accessories: { jewellery: "statement earrings", bag: "structured work bag", sandals: "pointed heels" },
                overall_tip: "Dark tones and bold eyes for late working nights - stay sharp and confident."
            }
        },
        university: {
            morning: {
                face: { foundation: "BB cream light coverage", concealer: "under eyes", blush: "soft peach", highlight: "skip", contour: "skip", tip: "BB cream is fast and comfortable for uni." },
                eyes: { eyeshadow: "skip or light shimmer", eyeliner: "kajal lower lash line", mascara: "brown mascara", brows: "brush and set", tip: "Kajal is quick and looks great." },
                lips: { liner: "skip", lipstick: "tinted lip balm", gloss: "clear gloss", tip: "Tinted balm is effortless for class." },
                outfit: { dressing: "casual jeans and light kurta", dupatta: "skip or light scarf" },
                accessories: { jewellery: "stud earrings", bag: "backpack", sandals: "white sneakers" },
                overall_tip: "Keep it simple, quick, and comfortable for university mornings."
            },
            day: {
                face: { foundation: "light to medium tinted moisturizer", concealer: "spot conceal", blush: "coral blush", highlight: "subtle", contour: "skip", tip: "Tinted moisturizer feels like skin." },
                eyes: { eyeshadow: "shimmer pink or bronze", eyeliner: "thin wing", mascara: "black mascara", brows: "filled in lightly", tip: "A little wing adds polish without effort." },
                lips: { liner: "nude liner", lipstick: "coral or nude pink", gloss: "gloss optional", tip: "Coral brightens a uni daytime look." },
                outfit: { dressing: "pastel printed lawn suit", dupatta: "printed matching" },
                accessories: { jewellery: "fun colorful earrings", bag: "crossbody or backpack", sandals: "sandals or sneakers" },
                overall_tip: "Playful and fresh - express yourself at university."
            },
            evening: {
                face: { foundation: "medium coverage", concealer: "brightening", blush: "berry pink", highlight: "subtle shimmer", contour: "light", tip: "Evening uni events can have a bit more glam." },
                eyes: { eyeshadow: "smoky taupe", eyeliner: "extended wing", mascara: "volumizing", brows: "defined", tip: "Smoky taupe is elegant and easy." },
                lips: { liner: "rose liner", lipstick: "rosy pink", gloss: "skip", tip: "Rose pink is universally flattering." },
                outfit: { dressing: "printed silk kurta or semi-formal dress", dupatta: "chiffon matching" },
                accessories: { jewellery: "gold layered chains or jhumkas", bag: "small sling", sandals: "block heels" },
                overall_tip: "Step up for evening events with smoky eyes and a rosy lip."
            },
            night: {
                face: { foundation: "medium to full coverage", concealer: "bright", blush: "hot pink", highlight: "glow highlight", contour: "defined", tip: "Go glam for night university events." },
                eyes: { eyeshadow: "glitter or shimmer eye", eyeliner: "wing liner", mascara: "dramatic", brows: "bold", tip: "Glitter eyes for fun night events." },
                lips: { liner: "berry liner", lipstick: "berry or red", gloss: "skip", tip: "Bold lip for night - own it." },
                outfit: { dressing: "dark or bright colored fancy dress or gown", dupatta: "optional" },
                accessories: { jewellery: "statement earrings or necklace", bag: "small clutch", sandals: "heeled sandals" },
                overall_tip: "Be bold and glamorous for night university events - have fun with it!"
            }
        },
        date: {
            morning: {
                face: { foundation: "dewy light coverage", concealer: "under eyes", blush: "rosy pink", highlight: "inner glow highlight", contour: "skip", tip: "Dewy skin looks naturally beautiful." },
                eyes: { eyeshadow: "shimmer rose", eyeliner: "thin nude inner, small black top", mascara: "lengthening black", brows: "soft and natural", tip: "Romantic shimmer eyes." },
                lips: { liner: "pink liner", lipstick: "soft pink gloss", gloss: "glossy on top", tip: "Glossy pink lips are irresistible." },
                outfit: { dressing: "blush pink or lavender flowy kurta", dupatta: "ivory net" },
                accessories: { jewellery: "delicate gold set", bag: "small saddle bag", sandals: "nude heels" },
                overall_tip: "Soft, romantic, and glowy - perfect for a morning date."
            },
            evening: {
                face: { foundation: "satin medium coverage", concealer: "bright", blush: "rose blush", highlight: "gold glow", contour: "soft jaw contour", tip: "Satin finish is romantic in evening light." },
                eyes: { eyeshadow: "warm rose gold", eyeliner: "smudged liner for depth", mascara: "volumizing", brows: "defined with soft arch", tip: "Rose gold is made for romantic evenings." },
                lips: { liner: "pink liner", lipstick: "medium pink satin", gloss: "clear center gloss", tip: "Glossy center trick makes lips look fuller." },
                outfit: { dressing: "dusty rose or burgundy shalwar kameez", dupatta: "chiffon with gold border" },
                accessories: { jewellery: "rose gold small set", bag: "rose gold clutch", sandals: "nude stilettos" },
                overall_tip: "Warmth, gold, and rose - the ultimate romantic evening look for fair skin."
            },
            night: {
                face: { foundation: "full coverage long wear", concealer: "luminous", blush: "deep rose", highlight: "blinding glow", contour: "sculpted", tip: "Luminous finish under evening lighting is magical." },
                eyes: { eyeshadow: "champagne and dark brown blend", eyeliner: "thick wing", mascara: "false lash", brows: "dramatic carved", tip: "The contrast of champagne and dark brown is breathtaking." },
                lips: { liner: "red liner", lipstick: "classic red satin", gloss: "skip", tip: "Red lips for a night date - unforgettable." },
                outfit: { dressing: "deep red or emerald green embroidered suit", dupatta: "gold zari dupatta" },
                accessories: { jewellery: "gold statement set with stones", bag: "gold clutch", sandals: "gold heels" },
                overall_tip: "Classic red lips and a bold eye - a night date look that leaves a lasting impression."
            },
            day: {
                face: { foundation: "medium coverage dewy", concealer: "brightening", blush: "coral peach", highlight: "gold", contour: "light", tip: "Fresh and glowing for a daytime date." },
                eyes: { eyeshadow: "peach shimmer", eyeliner: "nude waterline and thin top", mascara: "black", brows: "natural", tip: "Peach is playful and sweet." },
                lips: { liner: "peach liner", lipstick: "peachy nude gloss", gloss: "glossy", tip: "Peachy gloss is fresh and youthful." },
                outfit: { dressing: "mint or powder blue casual dress", dupatta: "white lace" },
                accessories: { jewellery: "delicate gold hoops", bag: "wicker or neutral bag", sandals: "nude flats" },
                overall_tip: "Light, fresh, and glowing - a daytime date look that feels natural and effortless."
            }
        },
        photoshoot: {
            morning: {
                face: { foundation: "full matte coverage for camera", concealer: "full brightening", blush: "peach pink defined", highlight: "blinding highlight for flash", contour: "sharp camera contour", tip: "Go heavier than usual for camera - it softens on photo." },
                eyes: { eyeshadow: "bronze and gold blend", eyeliner: "defined wing", mascara: "dramatic volumizing", brows: "HD sharp brows", tip: "Go bigger on brows for camera - they recede on film." },
                lips: { liner: "over line slightly", lipstick: "rose red matte", gloss: "skip for matte", tip: "Overlining fills lips naturally in photos." },
                outfit: { dressing: "jewel tone emerald or sapphire blue outfit", dupatta: "matching with mirror work" },
                accessories: { jewellery: "full traditional set", bag: "props for shoot", sandals: "heeled embroidered sandals" },
                overall_tip: "Camera-ready means going bolder than you think - trust the process."
            },
            day: {
                face: { foundation: "HD foundation full coverage", concealer: "color corrector + bright", blush: "pop of color", highlight: "strobe for photos", contour: "sharp cheekbones", tip: "HD products prevent flashback in photos." },
                eyes: { eyeshadow: "bold smoky or vibrant color", eyeliner: "graphic liner or thick wing", mascara: "false lash mascara", brows: "architectural brows", tip: "Bold eyes steal every photo." },
                lips: { liner: "matching or dark liner", lipstick: "bold statement lip", gloss: "optional high gloss", tip: "Glossy lips catch light beautifully in outdoor shoots." },
                outfit: { dressing: "bright red, mustard yellow or cobalt blue", dupatta: "contrasting color or matching" },
                accessories: { jewellery: "full traditional set or statement pieces", bag: "shoot prop", sandals: "embellished heels or flats" },
                overall_tip: "Be bold and fearless - photoshoots are for experimenting and having fun."
            },
            evening: {
                face: { foundation: "long wear full coverage", concealer: "bright", blush: "deep berry flush", highlight: "intense glow", contour: "dramatic sculpt", tip: "Layer and set well for long shoot sessions." },
                eyes: { eyeshadow: "burgundy and black smoky", eyeliner: "bold sharp wing", mascara: "dramatic", brows: "bold defined", tip: "Dramatic is perfect for evening shoots." },
                lips: { liner: "dark liner", lipstick: "deep plum or red", gloss: "skip", tip: "Deep lips photograph stunningly in evening light." },
                outfit: { dressing: "black or deep burgundy embroidered dress", dupatta: "gold zari work" },
                accessories: { jewellery: "statement bold set", bag: "props", sandals: "heeled embellished" },
                overall_tip: "Evening shoots call for drama - go all out."
            },
            night: {
                face: { foundation: "full glam stage coverage", concealer: "full bright", blush: "dramatic", highlight: "strobe light level", contour: "sculpted and defined", tip: "Studio lights wash out color - go heavy." },
                eyes: { eyeshadow: "glitter or metallic dramatic eye", eyeliner: "maximum impact", mascara: "false lashes recommended", brows: "full and sharp", tip: "False lashes make a huge difference in photos." },
                lips: { liner: "line precisely", lipstick: "classic red or bold berry", gloss: "high shine gloss", tip: "High shine lips glow under studio lights." },
                outfit: { dressing: "full bridal or formal outfit in rich color", dupatta: "heavy embellished" },
                accessories: { jewellery: "full bridal or statement set", bag: "clutch prop", sandals: "fully embellished heels" },
                overall_tip: "Night shoots need maximum drama - think bridal level glam."
            }
        },
        festival: {
            morning: {
                face: { foundation: "light coverage waterproof", concealer: "under eyes", blush: "bright coral", highlight: "glitter highlight", contour: "skip", tip: "Waterproof base survives festival heat." },
                eyes: { eyeshadow: "bright colored shimmer", eyeliner: "colorful liner", mascara: "waterproof mascara", brows: "natural", tip: "Have fun with color at festivals!" },
                lips: { liner: "orange or pink liner", lipstick: "vibrant orange or festival pink", gloss: "glossy", tip: "Vibrant festival lips set the mood." },
                outfit: { dressing: "bright printed lawn or cotton suit", dupatta: "contrasting bright color" },
                accessories: { jewellery: "colorful bangles and earrings", bag: "small sling", sandals: "comfortable flats or sandals" },
                overall_tip: "Express yourself with color - festivals are for fun and bold choices."
            },
            day: {
                face: { foundation: "waterproof medium coverage", concealer: "spot correct", blush: "vivid pink or peach", highlight: "glitter or holographic", contour: "skip", tip: "Glitter highlights are festival perfect." },
                eyes: { eyeshadow: "bold glitter eye or graphic liner", eyeliner: "colorful graphic", mascara: "waterproof black", brows: "fun colored or normal", tip: "Glitter eyes are the ultimate festival look." },
                lips: { liner: "bright liner", lipstick: "bold statement festival lip", gloss: "glossy", tip: "Match lip to your energy level - bold!" },
                outfit: { dressing: "printed or embroidered colorful lawn suit", dupatta: "bright contrasting" },
                accessories: { jewellery: "tribal or chunky colorful jewellery", bag: "festival bag", sandals: "comfortable cute sandals" },
                overall_tip: "Glitter, color, and waterproof - festival beauty is all about expression."
            },
            evening: {
                face: { foundation: "setting-spray-set full coverage", concealer: "bright", blush: "berry or rose", highlight: "dazzling shimmer", contour: "light", tip: "Bake and set for evening outdoor events." },
                eyes: { eyeshadow: "smoky bronze glitter", eyeliner: "smudged kohl", mascara: "dramatic", brows: "defined", tip: "Smoky bronze adds festival mystique." },
                lips: { liner: "berry", lipstick: "berry bold satin", gloss: "skip", tip: "Berry lips photograph beautifully at evening festivals." },
                outfit: { dressing: "embroidered or mirror work outfit in rich color", dupatta: "evening suitable" },
                accessories: { jewellery: "statement or tribal pieces", bag: "potli or sling", sandals: "comfortable heeled sandals" },
                overall_tip: "Evening festivals deserve bold berry lips and a glitter eye."
            },
            night: {
                face: { foundation: "long wear full", concealer: "bright", blush: "dramatic pink", highlight: "blinding", contour: "sculpted", tip: "Long-wear products are essential for night festivals." },
                eyes: { eyeshadow: "full glitter or metallic drama", eyeliner: "bold double liner", mascara: "false lash effect", brows: "sharp and bold", tip: "Night festivals = maximum glitter." },
                lips: { liner: "red or dark liner", lipstick: "red or dark bold lip", gloss: "skip", tip: "Dark bold lip for night drama." },
                outfit: { dressing: "sequin or metallic or bright neon outfit", dupatta: "optional or skip" },
                accessories: { jewellery: "statement party jewellery", bag: "metallic or neon clutch", sandals: "embellished heels" },
                overall_tip: "Night festival is your chance to go maximum glitter and bold - no limits!"
            }
        }
    },

    // -- Medium Skin Tone -----------------------------
    medium: {
        everyday: {
            morning: {
                face: { foundation: "warm beige medium coverage", concealer: "peach or orange color correct under eyes", blush: "warm peach-coral blush", highlight: "warm gold highlight", contour: "soft brown contour", tip: "Warm undertones suit medium skin beautifully." },
                eyes: { eyeshadow: "matte warm brown", eyeliner: "thin brown pencil", mascara: "brown mascara", brows: "lightly filled warm brown", tip: "Warm browns look natural on medium skin." },
                lips: { liner: "warm nude liner", lipstick: "terracotta nude", gloss: "skip or clear", tip: "Terracotta is a natural match for medium skin." },
                outfit: { dressing: "warm mustard or earthy tone cotton suit", dupatta: "off white with embroidery" },
                accessories: { jewellery: "gold stud earrings", bag: "tan or brown tote", sandals: "tan flat sandals" },
                overall_tip: "Embrace warm earth tones - they're made for your skin."
            },
            day: {
                face: { foundation: "warm medium coverage SPF", concealer: "one shade lighter", blush: "coral blush", highlight: "gold highlight", contour: "soft taupe", tip: "Gold and coral are your best day friends." },
                eyes: { eyeshadow: "copper shimmer lid", eyeliner: "thin black", mascara: "black mascara", brows: "defined natural arch", tip: "Copper is stunning on medium skin in daylight." },
                lips: { liner: "coral liner", lipstick: "warm coral matte", gloss: "skip", tip: "Coral matte is fresh and confident." },
                outfit: { dressing: "orange or terracotta printed lawn suit", dupatta: "matching printed" },
                accessories: { jewellery: "gold hoops", bag: "camel crossbody", sandals: "tan wedges" },
                overall_tip: "Warm oranges and corals are your power colors."
            },
            evening: {
                face: { foundation: "satin medium-full coverage", concealer: "brightening", blush: "peachy rose", highlight: "rose gold", contour: "medium brown", tip: "Rose gold highlights glow on medium skin." },
                eyes: { eyeshadow: "bronze and brown smoky", eyeliner: "smudged dark brown", mascara: "volumizing black", brows: "defined arch", tip: "Bronze smoke is effortlessly elegant." },
                lips: { liner: "brick liner", lipstick: "brick red satin", gloss: "skip", tip: "Brick red is an amazing evening shade for medium skin." },
                outfit: { dressing: "brick red or rust chiffon kurta", dupatta: "gold border dupatta" },
                accessories: { jewellery: "gold jhumkas", bag: "gold clutch", sandals: "gold block heels" },
                overall_tip: "Brick, rust and gold are absolutely perfect for medium skin in the evening."
            },
            night: {
                face: { foundation: "full warm coverage", concealer: "color corrected bright", blush: "deep bronze flush", highlight: "blinding gold", contour: "sharp brown", tip: "Sharp gold glow at night is stunning." },
                eyes: { eyeshadow: "deep brown and copper glitter", eyeliner: "thick smudged", mascara: "dramatic black", brows: "bold carved", tip: "Copper glitter is dramatic and beautiful on medium skin." },
                lips: { liner: "deep brown liner", lipstick: "deep brown-red", gloss: "skip", tip: "Deep brown red is a showstopper on medium skin." },
                outfit: { dressing: "chocolate brown or deep emerald embroidered outfit", dupatta: "gold zari" },
                accessories: { jewellery: "gold polki set", bag: "gold clutch", sandals: "gold stilettos" },
                overall_tip: "Deep warm tones with gold - medium skin at night is absolutely stunning."
            }
        },
        wedding: {
            morning: { face: { foundation: "full warm coverage bridal", concealer: "orange correct then bright", blush: "peachy golden blush", highlight: "gold beam", contour: "warm brown sculpt", tip: "Orange corrector removes under eye darkness beautifully." }, eyes: { eyeshadow: "warm gold and copper blend", eyeliner: "kajal wing", mascara: "dramatic black", brows: "defined full brows", tip: "Gold eyes on medium skin look bridal and gorgeous." }, lips: { liner: "coral pink liner", lipstick: "warm pink or coral", gloss: "clear center", tip: "Warm pink is perfect for day wedding." }, outfit: { dressing: "golden yellow or peach lehenga", dupatta: "net dupatta with gold work" }, accessories: { jewellery: "polki or kundan set", bag: "embroidered potli", sandals: "gold khussa" }, overall_tip: "Golden tones suit medium skin like a dream at weddings." },
            evening: { face: { foundation: "full HD coverage", concealer: "full bright", blush: "deep peach rose", highlight: "intense gold", contour: "sharp warm brown", tip: "HD foundation looks flawless on camera." }, eyes: { eyeshadow: "brown copper burgundy blend", eyeliner: "thick kohl with wing", mascara: "false lash effect", brows: "bold HD brows", tip: "This blend is made for medium skin." }, lips: { liner: "deep rose liner", lipstick: "deep rose warm red", gloss: "skip", tip: "Warm red is iconic on medium skin at weddings." }, outfit: { dressing: "red or maroon with heavy gold work lehenga", dupatta: "matching with gold border" }, accessories: { jewellery: "full gold and kundan set", bag: "gold minaudiere", sandals: "gold embellished heels" }, overall_tip: "Red and gold on medium skin is a bridal masterpiece." },
            night: { face: { foundation: "heavy full warm coverage", concealer: "correct and bright", blush: "deep bronzed rose", highlight: "blinding warm gold", contour: "fully sculpted", tip: "Bake and set to last through the night." }, eyes: { eyeshadow: "black smoky with bronze inner corner", eyeliner: "double winged kohl", mascara: "falsies", brows: "carved and bold", tip: "Bronze inner corner is magical on medium skin." }, lips: { liner: "deep plum", lipstick: "plum deep matte", gloss: "skip", tip: "Plum on medium skin at night is extraordinary." }, outfit: { dressing: "deep plum or forest green heavy work saree or lehnga", dupatta: "gold or silver shimmer" }, accessories: { jewellery: "statement gold set with gems", bag: "embellished clutch", sandals: "embellished heels" }, overall_tip: "Plum, gold, and deep tones - you will look unforgettable." },
            day: { face: { foundation: "dewy warm medium", concealer: "bright", blush: "warm peach", highlight: "gold dewy", contour: "soft", tip: "Dewy finish photographs beautifully in daylight." }, eyes: { eyeshadow: "warm copper and bronze", eyeliner: "smudged warm brown", mascara: "black", brows: "natural full fill", tip: "Copper eyes glow in outdoor light." }, lips: { liner: "warm nude", lipstick: "warm peach pink", gloss: "glossy", tip: "Peach gloss is stunning on medium skin." }, outfit: { dressing: "mint green or sky blue anarkali", dupatta: "ivory net with gold" }, accessories: { jewellery: "gold and pearl set", bag: "ivory clutch", sandals: "gold heels" }, overall_tip: "Fresh and dewy with warm copper tones for daytime wedding events." }
        },
        party: {
            evening: { face: { foundation: "medium-full coverage", concealer: "bright", blush: "hot coral flush", highlight: "gold strobe", contour: "warm cheekbone", tip: "Gold strobe is perfect for medium skin parties." }, eyes: { eyeshadow: "burnt orange and gold glitter", eyeliner: "sharp wing", mascara: "volumizing", brows: "defined bold", tip: "Burnt orange is a showstopper on medium skin." }, lips: { liner: "coral liner", lipstick: "bold coral satin", gloss: "glossy top", tip: "Coral party lip is always a crowd pleaser." }, outfit: { dressing: "emerald green or cobalt blue dress", dupatta: "matching chiffon" }, accessories: { jewellery: "gold chain and earrings", bag: "metallic clutch", sandals: "gold heels" }, overall_tip: "Emerald or cobalt against medium skin is a stunning combination." },
            night: { face: { foundation: "full glam warm", concealer: "full bright", blush: "berry flush", highlight: "blinding", contour: "sharp", tip: "Go all out for night party glam." }, eyes: { eyeshadow: "copper and black smoky glitter", eyeliner: "double wing", mascara: "dramatic", brows: "sharp carved", tip: "Copper glitter smoky eye is iconic." }, lips: { liner: "red liner", lipstick: "warm red matte", gloss: "skip", tip: "Warm red on medium skin is jaw-dropping." }, outfit: { dressing: "royal blue or gold sequin outfit", dupatta: "optional" }, accessories: { jewellery: "statement pieces", bag: "sequin clutch", sandals: "heeled sandals" }, overall_tip: "Bold warm red lips and copper smoky eyes - a party look that never gets old." },
            morning: { face: { foundation: "light dewy", concealer: "under eyes", blush: "peach coral", highlight: "subtle gold", contour: "skip", tip: "Fresh glow for morning events." }, eyes: { eyeshadow: "peach shimmer", eyeliner: "thin", mascara: "brown", brows: "light fill", tip: "Peach shimmer is fun and fresh." }, lips: { liner: "nude", lipstick: "peachy nude", gloss: "gloss", tip: "Gloss adds a pop of youth." }, outfit: { dressing: "pastel mustard or sage green suit", dupatta: "light chiffon" }, accessories: { jewellery: "small gold earrings", bag: "small tote", sandals: "flats" }, overall_tip: "Light and fresh for morning events." },
            day: { face: { foundation: "medium matte", concealer: "bright", blush: "warm rose", highlight: "gold", contour: "taupe", tip: "Matte holds through afternoon parties." }, eyes: { eyeshadow: "warm brown bronze", eyeliner: "brown flick", mascara: "black", brows: "defined", tip: "Warm tones always look great." }, lips: { liner: "brick liner", lipstick: "brick nude", gloss: "skip", tip: "Brick nudes are earthy and confident." }, outfit: { dressing: "terracotta or rust formal kurta", dupatta: "cream with border" }, accessories: { jewellery: "gold bangles", bag: "tan bag", sandals: "wedge sandals" }, overall_tip: "Earthy tones and warm makeup for a stylish daytime party." }
        },
        office: {
            morning: { face: { foundation: "warm light coverage SPF", concealer: "under eyes", blush: "warm peach", highlight: "skip", contour: "skip", tip: "Quick and polished for office mornings." }, eyes: { eyeshadow: "matte warm brown", eyeliner: "thin brown", mascara: "brown", brows: "groomed", tip: "Brown stays professional." }, lips: { liner: "nude warm liner", lipstick: "warm nude matte", gloss: "skip", tip: "Warm nude is flattering and appropriate." }, outfit: { dressing: "warm grey or camel formal suit", dupatta: "matching" }, accessories: { jewellery: "gold studs and watch", bag: "structured bag", sandals: "block heels" }, overall_tip: "Professional, warm, and polished." },
            day: { face: { foundation: "medium warm coverage", concealer: "bright", blush: "rose nude", highlight: "subtle", contour: "skip", tip: "Keep it clean and polished." }, eyes: { eyeshadow: "taupe matte", eyeliner: "thin black", mascara: "black", brows: "defined", tip: "Clean taupe is office perfect." }, lips: { liner: "warm berry nude", lipstick: "berry nude", gloss: "skip", tip: "Berry nude is confident and professional." }, outfit: { dressing: "olive green or dark navy suit", dupatta: "matching" }, accessories: { jewellery: "pearl earrings", bag: "leather bag", sandals: "pointed heels" }, overall_tip: "Confident and polished for the work day." },
            evening: { face: { foundation: "refresh with setting spray", concealer: "touch up", blush: "coral rose", highlight: "gold touch", contour: "light", tip: "Quick evening refresh." }, eyes: { eyeshadow: "warm bronze", eyeliner: "extend the wing", mascara: "volumizing", brows: "define", tip: "Bronze transforms a day look." }, lips: { liner: "warm red liner", lipstick: "warm red", gloss: "skip", tip: "Warm red takes you from office to dinner." }, outfit: { dressing: "rust or copper kurta", dupatta: "deep teal" }, accessories: { jewellery: "gold statement earrings", bag: "clutch", sandals: "heels" }, overall_tip: "A quick bronze update and warm red lip - from desk to dinner." },
            night: { face: { foundation: "full warm coverage", concealer: "full bright", blush: "defined", highlight: "gold", contour: "structured", tip: "Full glam for late night events." }, eyes: { eyeshadow: "dark warm smoky", eyeliner: "bold", mascara: "dramatic", brows: "bold", tip: "Warm smoky is professional yet bold." }, lips: { liner: "nude liner", lipstick: "warm nude", gloss: "skip", tip: "Balance bold eyes with nude lips." }, outfit: { dressing: "forest green or deep maroon suit", dupatta: "matching" }, accessories: { jewellery: "statement earrings", bag: "structured bag", sandals: "pointed heels" }, overall_tip: "Deep warm tones and bold eyes - confident and sharp at night." }
        },
        university: {
            morning: { face: { foundation: "BB cream warm", concealer: "under eyes", blush: "peach", highlight: "skip", contour: "skip", tip: "Quick and easy BB cream." }, eyes: { eyeshadow: "skip", eyeliner: "kajal", mascara: "brown", brows: "brush", tip: "Kajal is the university staple." }, lips: { liner: "skip", lipstick: "tinted balm", gloss: "gloss", tip: "Balm keeps lips hydrated in class." }, outfit: { dressing: "casual jeans and kurta", dupatta: "skip" }, accessories: { jewellery: "studs", bag: "backpack", sandals: "sneakers" }, overall_tip: "Quick and comfortable for morning class." },
            day: { face: { foundation: "tinted moisturizer warm", concealer: "spot", blush: "warm coral", highlight: "subtle", contour: "skip", tip: "Tinted moisturizer looks natural." }, eyes: { eyeshadow: "warm shimmer", eyeliner: "thin wing", mascara: "black", brows: "filled light", tip: "A little wing goes a long way." }, lips: { liner: "nude", lipstick: "warm coral nude", gloss: "optional", tip: "Warm coral suits medium skin perfectly." }, outfit: { dressing: "printed warm colored lawn suit", dupatta: "matching" }, accessories: { jewellery: "earrings", bag: "crossbody", sandals: "sandals" }, overall_tip: "Warm, easy, and stylish for university." },
            evening: { face: { foundation: "medium coverage", concealer: "bright", blush: "rose warm", highlight: "gold", contour: "light", tip: "Step up for evening events." }, eyes: { eyeshadow: "warm brown smoky", eyeliner: "wing", mascara: "volumizing", brows: "defined", tip: "Warm brown smoky is versatile." }, lips: { liner: "brick liner", lipstick: "brick rose", gloss: "skip", tip: "Brick rose is elegant and modern." }, outfit: { dressing: "printed silk or semi-formal kurta", dupatta: "chiffon" }, accessories: { jewellery: "jhumkas", bag: "sling", sandals: "heels" }, overall_tip: "Warm browns and brick rose for evening university glam." },
            night: { face: { foundation: "medium-full warm", concealer: "bright", blush: "hot coral", highlight: "gold glow", contour: "defined", tip: "Fun glam for night events." }, eyes: { eyeshadow: "glitter copper", eyeliner: "wing", mascara: "dramatic", brows: "bold", tip: "Copper glitter for night fun." }, lips: { liner: "berry liner", lipstick: "berry warm", gloss: "skip", tip: "Berry is bold and fun." }, outfit: { dressing: "bold colored fancy dress", dupatta: "optional" }, accessories: { jewellery: "statement earrings", bag: "clutch", sandals: "heels" }, overall_tip: "Be bold and have fun at night university events." }
        },
        date: {
            morning: { face: { foundation: "dewy warm", concealer: "bright", blush: "warm peach rose", highlight: "gold inner glow", contour: "skip", tip: "Warm dewy glow is naturally attractive." }, eyes: { eyeshadow: "warm peach shimmer", eyeliner: "nude waterline thin top", mascara: "lengthening", brows: "soft", tip: "Peach shimmer is warm and inviting." }, lips: { liner: "warm pink liner", lipstick: "warm pink gloss", gloss: "glossy", tip: "Warm pink is romantic and natural." }, outfit: { dressing: "warm peach or apricot flowy kurta", dupatta: "cream lace" }, accessories: { jewellery: "gold delicate set", bag: "saddle bag", sandals: "nude heels" }, overall_tip: "Warm, glowy, and romantic for a morning date." },
            evening: { face: { foundation: "satin warm medium", concealer: "bright", blush: "rose gold flush", highlight: "rose gold glow", contour: "warm jaw", tip: "Rose gold is your signature." }, eyes: { eyeshadow: "copper rose gold blend", eyeliner: "smudged liner", mascara: "volumizing", brows: "defined arch", tip: "Copper rose gold is the most romantic eye on medium skin." }, lips: { liner: "warm rose liner", lipstick: "warm rose satin", gloss: "center gloss", tip: "Warm rose is effortlessly romantic." }, outfit: { dressing: "burnt orange or warm rose shalwar kameez", dupatta: "gold border" }, accessories: { jewellery: "rose gold small set", bag: "rose gold clutch", sandals: "nude heels" }, overall_tip: "Copper, rose gold, and warm tones - you will leave an unforgettable impression." },
            night: { face: { foundation: "full warm coverage", concealer: "luminous", blush: "deep warm rose", highlight: "blinding gold", contour: "sculpted warm", tip: "Luminous skin in candlelight is magical." }, eyes: { eyeshadow: "deep brown gold blend", eyeliner: "thick wing", mascara: "false lash", brows: "carved", tip: "Deep gold on medium skin is breathtaking." }, lips: { liner: "warm red liner", lipstick: "warm red matte", gloss: "skip", tip: "Warm red on medium skin is a classic beauty standard." }, outfit: { dressing: "deep emerald or royal blue embroidered suit", dupatta: "gold zari" }, accessories: { jewellery: "gold statement set", bag: "gold clutch", sandals: "gold heels" }, overall_tip: "Deep eyes, warm red lip, gold glow - a night date look that captivates." },
            day: { face: { foundation: "medium dewy warm", concealer: "bright", blush: "warm coral", highlight: "gold", contour: "light", tip: "Fresh and glowing for daytime." }, eyes: { eyeshadow: "warm bronze shimmer", eyeliner: "thin nude and thin black", mascara: "black", brows: "natural", tip: "Bronze is playful and warm." }, lips: { liner: "warm peach", lipstick: "warm peach gloss", gloss: "glossy", tip: "Warm peach gloss is perfect for daytime." }, outfit: { dressing: "yellow or green casual dress", dupatta: "white lace" }, accessories: { jewellery: "gold hoops", bag: "neutral", sandals: "flats" }, overall_tip: "Warm, bright and fresh - a daytime date look full of life." }
        },
        photoshoot: {
            morning: { face: { foundation: "full warm HD", concealer: "color correct orange then bright", blush: "warm pink coral", highlight: "blinding warm gold for camera", contour: "sharp warm brown", tip: "Camera requires heavier application - go bold." }, eyes: { eyeshadow: "warm gold bronze", eyeliner: "wing", mascara: "dramatic", brows: "HD sharp warm brown", tip: "Warm brows look most natural for medium skin on camera." }, lips: { liner: "slightly overline", lipstick: "coral red", gloss: "skip matte", tip: "Matte photographs crisper on camera." }, outfit: { dressing: "cobalt blue or emerald green outfit", dupatta: "matching with embellishment" }, accessories: { jewellery: "full traditional set", bag: "shoot prop", sandals: "embroidered heels" }, overall_tip: "Bold and warm - let your skin tone shine through the camera." },
            day: { face: { foundation: "HD warm full coverage", concealer: "correct and bright", blush: "warm pop", highlight: "strobe warm gold", contour: "sharp warm cheeks", tip: "Warm strobe reads beautifully in outdoor shoots." }, eyes: { eyeshadow: "bold warm smoky or vibrant", eyeliner: "graphic or thick", mascara: "falsies", brows: "architectural warm", tip: "Go bold and warm for outdoor shoots." }, lips: { liner: "match or dark", lipstick: "bold warm statement", gloss: "optional", tip: "Glossy lips reflect light beautifully outdoors." }, outfit: { dressing: "mustard yellow or deep teal outfit", dupatta: "contrasting" }, accessories: { jewellery: "full traditional set", bag: "props", sandals: "embellished heels" }, overall_tip: "Warm, bold, and photogenic - medium skin was made for the camera." },
            evening: { face: { foundation: "long wear full warm", concealer: "bright", blush: "deep warm rose", highlight: "intense", contour: "dramatic", tip: "Set well for long shoot sessions." }, eyes: { eyeshadow: "warm burgundy copper", eyeliner: "bold wing", mascara: "dramatic", brows: "bold defined", tip: "Burgundy copper is stunning on camera." }, lips: { liner: "deep warm liner", lipstick: "deep warm red or plum", gloss: "skip", tip: "Deep warm lips photograph with depth." }, outfit: { dressing: "deep red or emerald embroidered dress", dupatta: "gold work" }, accessories: { jewellery: "statement full set", bag: "props", sandals: "embellished heels" }, overall_tip: "Evening shoots with warm drama - you will look unforgettable in every frame." },
            night: { face: { foundation: "full stage warm", concealer: "full bright", blush: "dramatic warm", highlight: "strobe level", contour: "sculpted", tip: "Studio lights require maximum warmth and coverage." }, eyes: { eyeshadow: "copper glitter dramatic", eyeliner: "maximum impact", mascara: "false lashes", brows: "full sharp", tip: "False lashes are a must for night studio shoots." }, lips: { liner: "precise", lipstick: "bold warm red", gloss: "high shine", tip: "High shine red on medium skin under studio lights is iconic." }, outfit: { dressing: "full bridal or formal rich colored outfit", dupatta: "heavy embellished" }, accessories: { jewellery: "full bridal or statement", bag: "clutch prop", sandals: "embellished heels" }, overall_tip: "Maximum glam - medium skin under studio lights is spectacular." }
        },
        festival: {
            morning: { face: { foundation: "waterproof warm light", concealer: "under eyes", blush: "coral bright", highlight: "warm glitter", contour: "skip", tip: "Waterproof for outdoor festivals." }, eyes: { eyeshadow: "warm vibrant shimmer", eyeliner: "colorful or brown", mascara: "waterproof", brows: "natural", tip: "Color is the festival spirit." }, lips: { liner: "warm orange", lipstick: "vibrant warm orange or coral", gloss: "glossy", tip: "Bold orange on medium skin pops." }, outfit: { dressing: "bright printed lawn", dupatta: "contrasting bright" }, accessories: { jewellery: "colorful bangles", bag: "small sling", sandals: "flat sandals" }, overall_tip: "Warm colors and waterproof base - enjoy the festival!" },
            day: { face: { foundation: "waterproof warm medium", concealer: "spot", blush: "vivid coral", highlight: "gold glitter", contour: "skip", tip: "Glitter gold pops on medium skin." }, eyes: { eyeshadow: "bold warm glitter", eyeliner: "copper or graphic", mascara: "waterproof", brows: "natural or colored", tip: "Copper glitter is the festival queen." }, lips: { liner: "warm liner", lipstick: "bold warm statement", gloss: "glossy", tip: "Be bold and bright!" }, outfit: { dressing: "colorful embroidered lawn suit", dupatta: "bright contrasting" }, accessories: { jewellery: "tribal chunky", bag: "festival bag", sandals: "comfortable sandals" }, overall_tip: "Go bold and warm - medium skin shines at festivals." },
            evening: { face: { foundation: "set medium warm", concealer: "bright", blush: "warm berry", highlight: "warm shimmer", contour: "light", tip: "Set well for outdoor evenings." }, eyes: { eyeshadow: "warm bronze glitter smoky", eyeliner: "smudged kohl", mascara: "dramatic", brows: "defined", tip: "Bronze smoky for evening mystique." }, lips: { liner: "brick berry", lipstick: "brick berry bold", gloss: "skip", tip: "Brick berry on medium skin is magnetic." }, outfit: { dressing: "embroidered or mirror work in warm tone", dupatta: "evening suitable" }, accessories: { jewellery: "tribal or statement", bag: "potli or sling", sandals: "comfortable heeled" }, overall_tip: "Brick berry lips and bronze eyes - an evening festival look to remember." },
            night: { face: { foundation: "long wear full warm", concealer: "bright", blush: "dramatic warm", highlight: "blinding", contour: "sculpted", tip: "Long wear for night festivals." }, eyes: { eyeshadow: "full copper or warm metallic glitter", eyeliner: "bold double", mascara: "false lash", brows: "sharp bold", tip: "Warm metallic at night is spectacular." }, lips: { liner: "deep warm liner", lipstick: "warm bold dark lip", gloss: "skip", tip: "Deep warm bold lip for the night." }, outfit: { dressing: "sequin or metallic warm outfit", dupatta: "optional" }, accessories: { jewellery: "statement party", bag: "metallic clutch", sandals: "embellished heels" }, overall_tip: "Night festival maximum warm glam - you are the star of the evening." }
        }
    },

    // -- Tan / Deep / Rich Skin Tones -----------------------
    // These share same structure, using deeper/richer tones
    tan: {
        everyday: {
            morning: { face: { foundation: "warm golden tan coverage", concealer: "orange corrector then bright", blush: "warm terracotta blush", highlight: "bronze shimmer", contour: "dark brown contour", tip: "Orange corrector cancels darkness beautifully on tan skin." }, eyes: { eyeshadow: "warm bronze matte", eyeliner: "brown pencil kajal", mascara: "brown-black mascara", brows: "medium brown fill", tip: "Warm browns complement tan skin naturally." }, lips: { liner: "terracotta liner", lipstick: "terracotta nude matte", gloss: "skip", tip: "Terracotta is your perfect everyday color." }, outfit: { dressing: "olive green or mustard cotton suit", dupatta: "cream border dupatta" }, accessories: { jewellery: "gold studs", bag: "tan bag", sandals: "earthy flat sandals" }, overall_tip: "Earthy warm tones are made for tan skin - own them." },
            day: { face: { foundation: "warm golden medium", concealer: "one lighter", blush: "coral warm blush", highlight: "gold highlight", contour: "brown", tip: "Gold and coral pop on tan skin in sunlight." }, eyes: { eyeshadow: "copper shimmer", eyeliner: "thin black", mascara: "black", brows: "filled medium", tip: "Copper is stunning on tan skin." }, lips: { liner: "brick liner", lipstick: "brick red matte", gloss: "skip", tip: "Brick red looks amazing on tan skin." }, outfit: { dressing: "yellow or burnt orange lawn suit", dupatta: "matching printed" }, accessories: { jewellery: "gold hoops", bag: "tan crossbody", sandals: "sandals" }, overall_tip: "Golden earth tones and copper are your power palette." },
            evening: { face: { foundation: "satin warm full", concealer: "bright", blush: "deep peach rose", highlight: "warm rose gold", contour: "deep brown", tip: "Rose gold glows on tan skin in evening light." }, eyes: { eyeshadow: "warm burgundy bronze", eyeliner: "smudged dark", mascara: "volumizing", brows: "defined", tip: "Burgundy bronze is breathtaking on tan skin." }, lips: { liner: "warm red", lipstick: "warm red satin", gloss: "skip", tip: "Warm red is your evening power lip." }, outfit: { dressing: "deep teal or burgundy chiffon", dupatta: "gold border" }, accessories: { jewellery: "gold jhumkas", bag: "gold clutch", sandals: "gold heels" }, overall_tip: "Burgundy eyes and warm red lip on tan skin - absolutely striking." },
            night: { face: { foundation: "full warm rich", concealer: "orange correct bright", blush: "bronze flush", highlight: "blinding gold bronze", contour: "sharp dark", tip: "Bronze highlight is your crown." }, eyes: { eyeshadow: "black gold glitter", eyeliner: "thick smudged", mascara: "dramatic", brows: "bold", tip: "Gold glitter on tan skin at night is otherworldly." }, lips: { liner: "deep plum", lipstick: "deep plum-brown", gloss: "skip", tip: "Deep brown-plum on tan skin is regal." }, outfit: { dressing: "deep gold or rich plum embroidered suit", dupatta: "gold zari" }, accessories: { jewellery: "gold statement set", bag: "gold clutch", sandals: "gold stilettos" }, overall_tip: "You are pure gold - literally and figuratively." }
        },
        wedding: {
            morning: { face: { foundation: "full warm golden bridal", concealer: "full bright orange correct", blush: "gold peach", highlight: "gold beam", contour: "warm sculpt", tip: "Warm golden base makes tan skin radiate." }, eyes: { eyeshadow: "gold and copper", eyeliner: "kajal wing", mascara: "dramatic", brows: "bold filled", tip: "Gold eyes on tan skin are bridal royalty." }, lips: { liner: "warm pink", lipstick: "warm coral pink", gloss: "clear", tip: "Warm pink lights up tan skin." }, outfit: { dressing: "golden yellow or warm peach lehnga", dupatta: "gold net" }, accessories: { jewellery: "polki kundan", bag: "embroidered potli", sandals: "gold khussa" }, overall_tip: "Gold and warm peach are your bridal perfection." },
            evening: { face: { foundation: "full HD warm", concealer: "bright", blush: "deep warm rose", highlight: "intense gold", contour: "sharp", tip: "Sharp golden glow for wedding evenings." }, eyes: { eyeshadow: "deep bronze burgundy", eyeliner: "thick wing kohl", mascara: "falsies", brows: "HD bold", tip: "Bronze burgundy on tan skin is spectacular." }, lips: { liner: "deep warm red", lipstick: "deep red warm matte", gloss: "skip", tip: "Deep warm red is your signature on tan skin." }, outfit: { dressing: "deep red or royal blue with gold work", dupatta: "gold zari border" }, accessories: { jewellery: "full gold kundan set", bag: "gold clutch", sandals: "gold heels" }, overall_tip: "Deep red and gold - tan skin at wedding events is breathtaking." },
            night: { face: { foundation: "heavy warm full", concealer: "correct bright", blush: "deep bronze rose", highlight: "blinding gold", contour: "full sculpt", tip: "Full sculpt for a night bridal event." }, eyes: { eyeshadow: "black smoky bronze", eyeliner: "double wing", mascara: "false lashes", brows: "carved", tip: "Black bronze smoky is dramatic perfection." }, lips: { liner: "deep plum", lipstick: "deep dark red plum", gloss: "skip", tip: "Deep dark lips on tan skin are beyond beautiful." }, outfit: { dressing: "deep maroon or forest green heavy work", dupatta: "gold shimmer" }, accessories: { jewellery: "statement full gold set", bag: "embellished clutch", sandals: "embellished heels" }, overall_tip: "You will be the most eye-catching person in the room." },
            day: { face: { foundation: "dewy warm medium", concealer: "bright", blush: "warm golden peach", highlight: "gold dewy", contour: "soft warm", tip: "Dewy warm finish for outdoor daytime weddings." }, eyes: { eyeshadow: "copper warm bronze", eyeliner: "smudged warm", mascara: "black", brows: "natural fill", tip: "Copper outdoor is stunning." }, lips: { liner: "warm nude", lipstick: "warm golden nude gloss", gloss: "glossy", tip: "Golden nude is fresh and beautiful on tan skin." }, outfit: { dressing: "sage green or sky blue anarkali", dupatta: "ivory gold" }, accessories: { jewellery: "gold pearl set", bag: "ivory clutch", sandals: "gold heels" }, overall_tip: "Fresh, warm, and glowy - a beautiful daytime wedding look for tan skin." }
        },
        party: {
            evening: { face: { foundation: "warm medium-full", concealer: "bright", blush: "coral bronze", highlight: "gold strobe", contour: "warm defined", tip: "Gold strobe is magnetic on tan skin." }, eyes: { eyeshadow: "burnt orange gold glitter", eyeliner: "sharp wing", mascara: "vol", brows: "bold defined", tip: "Burnt orange on tan skin is extraordinary." }, lips: { liner: "coral warm", lipstick: "bold coral warm", gloss: "top", tip: "Warm coral on tan is a head-turner." }, outfit: { dressing: "royal blue or hot pink dress", dupatta: "matching" }, accessories: { jewellery: "gold chain earrings", bag: "metallic clutch", sandals: "gold heels" }, overall_tip: "Vivid colors against tan skin are showstopping." },
            night: { face: { foundation: "full warm glam", concealer: "full bright", blush: "deep bronze flush", highlight: "blinding", contour: "sharp", tip: "Maximum glam for night parties." }, eyes: { eyeshadow: "copper black glitter smoky", eyeliner: "double wing", mascara: "dramatic", brows: "carved", tip: "Copper black smoky on tan skin is iconic." }, lips: { liner: "warm red", lipstick: "warm red matte", gloss: "skip", tip: "Warm red on tan skin at night is unforgettable." }, outfit: { dressing: "gold sequin or emerald green party outfit", dupatta: "optional" }, accessories: { jewellery: "statement bold", bag: "sequin clutch", sandals: "heels" }, overall_tip: "Bold, warm, and fierce - you own the night." },
            morning: { face: { foundation: "warm light dewy", concealer: "under eyes", blush: "warm peach", highlight: "subtle", contour: "skip", tip: "Light and fresh." }, eyes: { eyeshadow: "warm shimmer", eyeliner: "thin", mascara: "brown", brows: "brush", tip: "Warm shimmer is fun." }, lips: { liner: "nude", lipstick: "warm nude", gloss: "gloss", tip: "Warm nude and gloss." }, outfit: { dressing: "bright printed morning suit", dupatta: "light" }, accessories: { jewellery: "small earrings", bag: "small tote", sandals: "flats" }, overall_tip: "Light, fresh, warm morning glow." },
            day: { face: { foundation: "warm medium matte", concealer: "bright", blush: "warm rose", highlight: "gold", contour: "brown", tip: "Matte holds through day parties." }, eyes: { eyeshadow: "warm brown bronze", eyeliner: "brown", mascara: "black", brows: "defined", tip: "Warm browns always win." }, lips: { liner: "terracotta", lipstick: "terracotta warm", gloss: "skip", tip: "Terracotta is your signature." }, outfit: { dressing: "warm colored formal kurta", dupatta: "matching cream" }, accessories: { jewellery: "gold bangles", bag: "tan bag", sandals: "wedges" }, overall_tip: "Earthy warm tones for tan skin day parties." }
        },
        office: {
            morning: { face: { foundation: "warm light coverage", concealer: "under eyes", blush: "warm peach", highlight: "skip", contour: "skip", tip: "Quick and warm for office." }, eyes: { eyeshadow: "warm matte taupe brown", eyeliner: "brown thin", mascara: "brown", brows: "groomed", tip: "Warm neutrals are office safe." }, lips: { liner: "terracotta nude", lipstick: "terracotta nude", gloss: "skip", tip: "Terracotta nude is always polished." }, outfit: { dressing: "warm camel or khaki formal suit", dupatta: "matching" }, accessories: { jewellery: "gold studs watch", bag: "structured", sandals: "heels" }, overall_tip: "Warm and polished for the office." },
            day: { face: { foundation: "medium warm", concealer: "bright", blush: "warm nude rose", highlight: "subtle", contour: "skip", tip: "Professional all day." }, eyes: { eyeshadow: "warm taupe", eyeliner: "thin black", mascara: "black", brows: "defined", tip: "Warm taupe is office standard." }, lips: { liner: "warm brick nude", lipstick: "warm brick nude", gloss: "skip", tip: "Brick nude reads confident." }, outfit: { dressing: "olive or dark brown formal suit", dupatta: "matching" }, accessories: { jewellery: "pearl or gold earrings", bag: "leather bag", sandals: "heels" }, overall_tip: "Warm professional tones suit tan skin beautifully." },
            evening: { face: { foundation: "refresh setting spray", concealer: "touch up", blush: "warm rose", highlight: "gold touch", contour: "light", tip: "Quick evening refresh." }, eyes: { eyeshadow: "warm copper extension", eyeliner: "extend wing", mascara: "vol", brows: "define", tip: "Copper refresh from day to evening." }, lips: { liner: "warm red", lipstick: "warm deep red", gloss: "skip", tip: "Warm red transforms any look." }, outfit: { dressing: "rust or deep teal kurta", dupatta: "gold dupatta" }, accessories: { jewellery: "gold earrings", bag: "clutch", sandals: "heels" }, overall_tip: "Office to dinner - warm copper and deep red." },
            night: { face: { foundation: "full warm coverage", concealer: "bright", blush: "defined", highlight: "warm gold", contour: "structured", tip: "Full warm glam for late nights." }, eyes: { eyeshadow: "warm dark smoky", eyeliner: "bold", mascara: "dramatic", brows: "bold", tip: "Warm dark smoky is confident." }, lips: { liner: "nude warm", lipstick: "warm nude", gloss: "skip", tip: "Nude balances bold eyes." }, outfit: { dressing: "deep warm formal suit", dupatta: "matching" }, accessories: { jewellery: "statement earrings", bag: "bag", sandals: "heels" }, overall_tip: "Warm, bold, and confident for late nights." }
        },
        university: {
            morning: { face: { foundation: "BB cream warm tan", concealer: "under eyes", blush: "warm peach", highlight: "skip", contour: "skip", tip: "Quick warm BB for class." }, eyes: { eyeshadow: "skip", eyeliner: "kajal", mascara: "brown black", brows: "brush", tip: "Kajal is your go-to." }, lips: { liner: "skip", lipstick: "warm tinted balm", gloss: "gloss", tip: "Warm tinted balm." }, outfit: { dressing: "casual warm colored kurta jeans", dupatta: "skip" }, accessories: { jewellery: "studs", bag: "backpack", sandals: "sneakers" }, overall_tip: "Quick, warm, and comfortable." },
            day: { face: { foundation: "warm tinted moisturizer", concealer: "spot", blush: "warm coral", highlight: "subtle", contour: "skip", tip: "Tinted moisturizer feels like skin." }, eyes: { eyeshadow: "warm shimmer copper", eyeliner: "thin wing", mascara: "black", brows: "light filled", tip: "Copper shimmer suits tan skin." }, lips: { liner: "terracotta nude", lipstick: "terracotta", gloss: "optional", tip: "Terracotta is your go-to." }, outfit: { dressing: "warm printed lawn suit", dupatta: "matching" }, accessories: { jewellery: "fun earrings", bag: "crossbody", sandals: "sandals" }, overall_tip: "Warm and effortless for university days." },
            evening: { face: { foundation: "medium warm coverage", concealer: "bright", blush: "warm rose", highlight: "gold", contour: "light", tip: "Step up for evening." }, eyes: { eyeshadow: "warm brown smoky", eyeliner: "wing", mascara: "volumizing", brows: "defined", tip: "Warm brown smoky." }, lips: { liner: "brick red", lipstick: "brick red", gloss: "skip", tip: "Brick red is elegant on tan skin." }, outfit: { dressing: "semi-formal warm printed kurta", dupatta: "chiffon" }, accessories: { jewellery: "jhumkas", bag: "sling", sandals: "heels" }, overall_tip: "Warm browns and brick red for evening events." },
            night: { face: { foundation: "medium full warm", concealer: "bright", blush: "warm bronze", highlight: "gold glow", contour: "defined", tip: "Bold and fun for night events." }, eyes: { eyeshadow: "copper glitter warm", eyeliner: "wing", mascara: "dramatic", brows: "bold", tip: "Copper glitter for night fun." }, lips: { liner: "berry warm", lipstick: "berry warm bold", gloss: "skip", tip: "Bold berry for night." }, outfit: { dressing: "bold dark fancy dress", dupatta: "optional" }, accessories: { jewellery: "statement earrings", bag: "clutch", sandals: "heels" }, overall_tip: "Bold warm glam for night university events." }
        },
        date: {
            morning: { face: { foundation: "warm dewy medium", concealer: "bright", blush: "warm peach gold", highlight: "inner gold glow", contour: "skip", tip: "Warm dewy glow is irresistible." }, eyes: { eyeshadow: "warm copper shimmer", eyeliner: "nude waterline black top", mascara: "lengthening", brows: "soft natural", tip: "Copper shimmer is warm and romantic." }, lips: { liner: "warm pink liner", lipstick: "warm pink gloss", gloss: "glossy", tip: "Warm pink is sweet and romantic." }, outfit: { dressing: "warm peach or yellow flowy kurta", dupatta: "cream" }, accessories: { jewellery: "delicate gold", bag: "small saddle", sandals: "nude heels" }, overall_tip: "Warm glow and soft copper eyes - naturally captivating." },
            evening: { face: { foundation: "satin warm medium-full", concealer: "bright", blush: "rose gold warm flush", highlight: "rose gold", contour: "warm jaw", tip: "Rose gold glow is your magic." }, eyes: { eyeshadow: "deep copper rose gold", eyeliner: "smudged wing", mascara: "vol", brows: "defined arch", tip: "Deep copper rose gold is perfection." }, lips: { liner: "warm rose", lipstick: "warm rose deep satin", gloss: "center", tip: "Deep warm rose is romantic." }, outfit: { dressing: "terracotta or warm peach shalwar kameez", dupatta: "gold border" }, accessories: { jewellery: "rose gold set", bag: "rose gold clutch", sandals: "nude heels" }, overall_tip: "Deep copper rose gold and warm tones - you are irresistible." },
            night: { face: { foundation: "full warm luminous", concealer: "bright", blush: "deep warm rose", highlight: "blinding bronze gold", contour: "sculpted", tip: "Bronze gold highlight under candlelight is magical." }, eyes: { eyeshadow: "deep warm brown gold", eyeliner: "thick wing", mascara: "false lash", brows: "carved", tip: "Deep warm gold eyes are breathtaking on tan skin." }, lips: { liner: "warm deep red", lipstick: "warm deep red matte", gloss: "skip", tip: "Deep warm red on tan skin - a statement of beauty." }, outfit: { dressing: "deep emerald or rich maroon suit", dupatta: "gold zari" }, accessories: { jewellery: "full gold statement set", bag: "gold clutch", sandals: "gold heels" }, overall_tip: "Deep gold eyes and warm red lips - a night date look unlike any other." },
            day: { face: { foundation: "warm dewy medium", concealer: "bright", blush: "warm coral", highlight: "gold", contour: "light", tip: "Fresh and glowing for daytime." }, eyes: { eyeshadow: "warm copper bronze shimmer", eyeliner: "thin", mascara: "black", brows: "natural", tip: "Copper bronze is fresh and warm." }, lips: { liner: "warm peach", lipstick: "warm peach gloss", gloss: "glossy", tip: "Warm peach gloss for a bright date." }, outfit: { dressing: "mustard or green casual dress", dupatta: "white" }, accessories: { jewellery: "gold hoops", bag: "neutral", sandals: "flats" }, overall_tip: "Warm, bright, and confident - a perfect daytime date." }
        },
        photoshoot: {
            morning: { face: { foundation: "full warm HD", concealer: "orange correct bright", blush: "warm coral", highlight: "warm blinding gold", contour: "sharp warm deep brown", tip: "Go heavy for camera - it softens in photos." }, eyes: { eyeshadow: "warm gold deep bronze", eyeliner: "wing", mascara: "dramatic", brows: "HD bold warm", tip: "Camera wants bold warm brows." }, lips: { liner: "overline slightly", lipstick: "warm red matte", gloss: "skip", tip: "Matte photographs beautifully." }, outfit: { dressing: "royal blue or rich emerald outfit", dupatta: "with gold embellishment" }, accessories: { jewellery: "full traditional set", bag: "props", sandals: "embroidered heels" }, overall_tip: "Warm and bold - tan skin was made for the camera." },
            day: { face: { foundation: "HD warm full", concealer: "correct bright", blush: "warm vivid", highlight: "warm gold strobe", contour: "sharp warm", tip: "Warm strobe reads beautifully." }, eyes: { eyeshadow: "bold warm smoky or vivid", eyeliner: "graphic or thick", mascara: "falsies", brows: "architectural", tip: "Bold warm and graphic for shoots." }, lips: { liner: "match or darker", lipstick: "bold warm statement", gloss: "optional", tip: "Glossy catches outdoor light." }, outfit: { dressing: "deep teal or burnt orange outfit", dupatta: "contrasting" }, accessories: { jewellery: "full set or statement", bag: "props", sandals: "embellished heels" }, overall_tip: "Bold warm camera look - you are the star." },
            evening: { face: { foundation: "long wear full warm", concealer: "bright", blush: "deep warm rose", highlight: "intense", contour: "dramatic", tip: "Long sessions need long wear." }, eyes: { eyeshadow: "warm burgundy copper deep", eyeliner: "bold wing", mascara: "dramatic", brows: "bold", tip: "Warm burgundy copper for evening shoots." }, lips: { liner: "deep warm", lipstick: "deep warm plum red", gloss: "skip", tip: "Deep warm lips have depth in photos." }, outfit: { dressing: "deep red or forest green embroidered", dupatta: "gold work" }, accessories: { jewellery: "full statement set", bag: "props", sandals: "embellished heels" }, overall_tip: "Evening photoshoot drama - warm and deep." },
            night: { face: { foundation: "full stage warm", concealer: "bright", blush: "dramatic", highlight: "strobe level", contour: "sculpted", tip: "Studio needs maximum warmth." }, eyes: { eyeshadow: "warm copper glitter max drama", eyeliner: "maximum impact", mascara: "false lashes", brows: "full sharp", tip: "False lashes transform photos." }, lips: { liner: "precise warm", lipstick: "warm bold red", gloss: "high shine", tip: "High shine warm red under studio lights." }, outfit: { dressing: "full bridal rich colored outfit", dupatta: "heavy embellished" }, accessories: { jewellery: "full bridal statement", bag: "clutch", sandals: "embellished heels" }, overall_tip: "Maximum warm glam - spectacular under studio lights." }
        },
        festival: {
            morning: { face: { foundation: "waterproof warm", concealer: "under eyes", blush: "coral warm", highlight: "gold glitter", contour: "skip", tip: "Waterproof for outdoor festivals." }, eyes: { eyeshadow: "warm vibrant", eyeliner: "warm colorful", mascara: "waterproof", brows: "natural", tip: "Warm vibrant colors pop." }, lips: { liner: "warm orange", lipstick: "warm bold orange", gloss: "glossy", tip: "Orange pops on tan skin." }, outfit: { dressing: "bright warm printed lawn", dupatta: "contrasting bright" }, accessories: { jewellery: "colorful bangles", bag: "sling", sandals: "flats" }, overall_tip: "Warm and vibrant - festival spirit!" },
            day: { face: { foundation: "waterproof warm medium", concealer: "spot", blush: "warm vivid coral", highlight: "warm gold glitter", contour: "skip", tip: "Glitter gold is gorgeous." }, eyes: { eyeshadow: "bold warm copper glitter", eyeliner: "copper graphic", mascara: "waterproof", brows: "natural", tip: "Copper glitter is made for tan skin." }, lips: { liner: "warm liner", lipstick: "bold warm statement", gloss: "glossy", tip: "Be bold." }, outfit: { dressing: "colorful embroidered lawn", dupatta: "bright contrasting" }, accessories: { jewellery: "tribal chunky", bag: "festival bag", sandals: "sandals" }, overall_tip: "Bold warm and vibrant - tan skin at festivals is a masterpiece." },
            evening: { face: { foundation: "set warm medium", concealer: "bright", blush: "warm berry bronze", highlight: "warm shimmer", contour: "light", tip: "Set for evening outdoor." }, eyes: { eyeshadow: "warm bronze glitter smoky", eyeliner: "smudged kohl", mascara: "dramatic", brows: "defined", tip: "Bronze smoky at evening." }, lips: { liner: "terracotta brick", lipstick: "terracotta brick", gloss: "skip", tip: "Terracotta on tan skin is perfect." }, outfit: { dressing: "warm embroidered mirror work outfit", dupatta: "evening suitable" }, accessories: { jewellery: "tribal statement", bag: "potli sling", sandals: "heeled sandals" }, overall_tip: "Terracotta and bronze - evening festival perfection." },
            night: { face: { foundation: "long wear full warm", concealer: "bright", blush: "dramatic warm", highlight: "blinding", contour: "sculpted", tip: "Long wear for night festivals." }, eyes: { eyeshadow: "full warm copper metallic glitter", eyeliner: "bold double", mascara: "false lash", brows: "bold sharp", tip: "Warm metallic max for night." }, lips: { liner: "deep warm", lipstick: "deep warm bold lip", gloss: "skip", tip: "Deep warm bold." }, outfit: { dressing: "sequin metallic warm outfit", dupatta: "optional" }, accessories: { jewellery: "statement party", bag: "metallic clutch", sandals: "heels" }, overall_tip: "Maximum warm glam at night - you are the festival queen." }
        }
    }
};

// Deep and Rich skin tones share tan's data (richer/deeper version)
makeupDatabase.deep = makeupDatabase.tan;
makeupDatabase.rich = makeupDatabase.tan;
makeupDatabase.light = makeupDatabase.fair;