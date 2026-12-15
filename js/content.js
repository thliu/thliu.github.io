/* CONTENT for every page of the site. Edit this file to change the portfolio.
     - projects: the order along the scale ruler (smallest to largest).
     - panels: one entry per page. "type" picks the layout:
       cover, about, contents, opener, idea, cols, phones, grid, closing, guide
       - "cols" pages sit on three columns. "layout" picks the arrangement:
         trio, stack-note, stack-side, portrait-note, wide-note, wide-side, side-wide, offset-pair, feature-stack, feature-trio, pair-note, pair, full, six, note-six, nine, callouts
         (guide.html shows each one at the shape it expects)
     - images: {"src": "images/<project>/<file>", "caption": "2 to 5 words", "credit": "optional", "fit": "contain" | "cover"}
       "ratio" (such as "3/4") only shapes a grey placeholder; real images keep their own shape.
       Leave "caption" out for no caption; add "alt" to describe the image for screen readers.
       "captions": "side" on a cols page puts each caption in column 3, beside its image (for wide drawings stacked in columns 1-2).
       "imageVersion": change it whenever you replace an image file, so browsers fetch the new copy.
       "hidden": true on a project (in "projects") keeps its pages here but leaves them out of the portfolio.
       "pins": [{"from": 1, "to": 0, "at": [x, y]}] on a page draws an arrow from image 1 to a spot on image 0 (x, y as fractions).
       "height": "74%" on an image makes it take that share of its space, bottom-aligned, leaving white space above.
       "meta" rows on an opener are ["Label", "Text"], or ["Label", "Text", "https://link"] to make the text a link.
       Leave "src" out (or point at a missing file) and a grey placeholder shows the path to fill.
   - photo: the picture of you on the home page.
   - monogram: path to your monogram SVG, shown at the left of the nav bar (leave "" to show your name).
   - pdf: the downloadable portfolio, linked from the nav bar, the Contact page and the footer.
*/
window.PORTFOLIO = {
  "name": "Tony Liu",
  "statement": "I design spaces that bring people together. For 15 years at Meta, I led Instagram and Facebook products used by hundreds of millions daily. Now I'm building places where communities form.",
  "projects": [
    {
      "slug": "leimert-threshold",
      "title": "Leimert Threshold",
      "scale": "Building + Site"
    },
    {
      "slug": "bowtie-library",
      "title": "Bowtie Library",
      "scale": "Building + Site"
    },
    {
      "slug": "lending-pavilion",
      "title": "Lending Pavilion",
      "scale": "Pavilion"
    },
    {
      "slug": "kitchen",
      "title": "St. Louis Kitchen",
      "scale": "Room"
    },
    {
      "slug": "roster",
      "title": "Roster",
      "scale": "Community"
    }
  ],
  "photo": {
    "src": "images/about/tony.jpg",
    "alt": "Tony Liu smiling in sunglasses, with the bay behind him"
  },
  "monogram": "images/monogram.svg",
  "imageVersion": "2026-12-15a",
  "panels": [
    {
      "type": "cover",
      "id": "cover"
    },
    {
      "type": "about",
      "id": "about",
      "headline": "People + Design + Technology",
      "body": "I live in San Francisco and spend much of my time in Hayes Valley, where I'm active in the neighborhood. I like taking an idea from a rough hunch to something people use every day, and I always start with a real problem someone has. To me, the best builders care equally about people, design and technology. You need deep empathy to know what to build, and real skill in design and technology to build it well.",
      "anchors": [
        [
          "Community",
          "Creating belonging in digital and physical spaces."
        ],
        [
          "Product",
          "Defining what to build, anchored in what people actually need."
        ],
        [
          "Design",
          "Designing intuitive experiences people want to return to."
        ]
      ]
    },
    {
      "type": "contents",
      "id": "contents"
    },
    {
      "type": "opener",
      "project": "leimert-threshold",
      "concept": "A front door from the city to the canyon",
      "meta": [
        [
          "Year",
          "2026"
        ],
        [
          "Context",
          "INARCH, UC Berkeley"
        ],
        [
          "Site",
          "Dimond Canyon, Oakland"
        ],
        [
          "Tools",
          "Rhino, Adobe Creative Suite"
        ]
      ],
      "hero": {
        "src": "images/leimert-threshold/plan-floor.png",
        "alt": "Floor plan"
      }
    },
    {
      "type": "cols",
      "layout": "full",
      "project": "leimert-threshold",
      "headline": "One stair, five different floors",
      "images": [
        {
          "src": "images/leimert-threshold/precedent-apartment-i.png",
          "alt": "Plans of Apartment I's five floors, 4F to B1, above program diagrams coloring living, bath, kitchen and stair",
          "caption": "Precedent: Apartment I, Tokyo, by Kumiko Inui. A winding central stair carves each of its five small floors into L, I and T shapes, and turns the living spaces toward the views as they open up at each level. My drawings of Inui's plans (top) and my own program diagrams (bottom)."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "feature-trio",
      "project": "leimert-threshold",
      "headline": "Informal trails, no front door",
      "images": [
        {
          "src": "images/leimert-threshold/site-plan-2.jpg",
          "alt": "Site plan of Dimond Canyon with Leimert Threshold, trails, roads and Leimert Bridge"
        },
        {
          "src": "images/leimert-threshold/site-sign-sq.jpg",
          "caption": "Informal trail by the site: not a public trail"
        },
        {
          "src": "images/leimert-threshold/site-street.jpg",
          "caption": "Leimert Blvd at Park Blvd: a sidewalk with no way down",
          "alt": "Leimert Blvd at Park Blvd: a sidewalk with no way down"
        },
        {
          "src": "images/leimert-threshold/site-bridge.jpg",
          "caption": "Leimert Bridge, high above the canyon trails"
        }
      ],
      "pins": [
        {
          "from": 1,
          "to": 0,
          "at": [
            0.297,
            0.311
          ]
        },
        {
          "from": 2,
          "to": 0,
          "at": [
            0.221,
            0.465
          ]
        },
        {
          "from": 3,
          "to": 0,
          "at": [
            0.657,
            0.728
          ]
        }
      ]
    },
    {
      "type": "cols",
      "layout": "full",
      "project": "leimert-threshold",
      "headline": "The same moves, cut into a canyon",
      "images": [
        {
          "src": "images/leimert-threshold/plan-floor-roof.png",
          "alt": "Leimert floor plan shaded by upper, middle and lower level, beside the roof plan",
          "caption": "Like Apartment I, Leimert is cut by a central stair into simple shapes: an L on the upper level, a T on the middle level and an I on the lower level. Where Apartment I stacks five full floors, Leimert splits one floor into three levels a few steps apart, each housing distinct functions with framed views as the building steps down into the canyon."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "offset-pair",
      "project": "leimert-threshold",
      "headline": "A building that descends to the trails",
      "images": [
        {
          "src": "images/leimert-threshold/render-trails.jpg",
          "alt": "Rendering of a board-formed concrete building stepping down into the canyon, a cyclist at its door",
          "caption": "Rendered using AI from my own inputs: photos of my paper model, my site model for placement, and my photos of the site. Seen from the north-northeast, the building steps down into the canyon, with Leimert Bridge behind."
        },
        {
          "src": "images/leimert-threshold/model-side-2.jpg",
          "caption": "Model cut in section reveals the building's elevation change as it steps down into the canyon"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "stack-note",
      "project": "leimert-threshold",
      "headline": "Compressed at the top, open below",
      "images": [
        {
          "src": "images/leimert-threshold/section-long-annotated.png",
          "caption": "Long section: as the stair descends into the canyon, ceiling height grows from 6'-6\" to 12'-6\""
        },
        {
          "src": "images/leimert-threshold/section-short.png",
          "caption": "Short section: the ceiling height compresses as visitors return from the canyon toward the entrance"
        }
      ],
      "captions": "side"
    },
    {
      "type": "opener",
      "project": "bowtie-library",
      "concept": "A children's library that turns as you climb",
      "meta": [
        [
          "Year",
          "2026"
        ],
        [
          "Context",
          "Arch 102, CCSF"
        ],
        [
          "Site",
          "Central Park, New York"
        ],
        [
          "Tools",
          "Rhino, Adobe Creative Suite, Forma Site Design, AI rendering"
        ]
      ],
      "hero": {
        "src": "images/bowtie-library/stair-wireframe.png",
        "alt": "Perspective of three turning floors linked by a red stair"
      }
    },
    {
      "type": "cols",
      "layout": "feature-stack",
      "project": "bowtie-library",
      "headline": "Tucked behind the zoo",
      "images": [
        {
          "src": "images/bowtie-library/site-map.png",
          "caption": "The site sits in a densely programmed corner of Central Park, near the zoo. The library keeps a small footprint, preserving paths, open sightlines and the surrounding meadows."
        },
        {
          "src": "images/bowtie-library/sun-study.png",
          "caption": "Daylight study: I compared two sites, one north of the zoo and one south of it. The northern site gets better sun all year."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "full",
      "project": "bowtie-library",
      "headline": "Lively below, quiet above",
      "images": [
        {
          "src": "images/bowtie-library/program-circulation.jpg",
          "alt": "Diagram of a red circulation path climbing from the cafe on 1F to quiet study areas on 3F, with spaces colored by activity level",
          "caption": "Program and circulation: visitors move from shared activities on the lower floors (cafe, storytime, maker space) to quieter spaces as they climb (reading room, quiet study area, stacks)."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "pair",
      "project": "bowtie-library",
      "headline": "Small on the ground, open above",
      "images": [
        {
          "src": "images/bowtie-library/plan-1f.jpg",
          "caption": "1F: a compact footprint preserves the park's open spaces and paths"
        },
        {
          "src": "images/bowtie-library/plan-2f.jpg",
          "caption": "2F: turned 30 degrees clockwise relative to 1F, it opens into two asymmetrical wings for storytime and the maker space"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "full",
      "captions": "side",
      "project": "bowtie-library",
      "headline": "Quiet floors turn above the park",
      "images": [
        {
          "src": "images/bowtie-library/plan-3f.png",
          "caption": "3F: turned 30 degrees counterclockwise relative to 1F, its two wings hold the reading room and stacks. The upper floors house the library's quieter functions."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "stack-note",
      "project": "bowtie-library",
      "headline": "Low at the knot, tall at the wings",
      "images": [
        {
          "src": "images/bowtie-library/section-long-dims.jpg",
          "caption": "Long section: ceilings rise from 7'-0\" at the core to 11'-0\" at the wing ends"
        },
        {
          "src": "images/bowtie-library/model-long.jpg",
          "caption": "Model, looking from the northeast toward the southwest, with a glimpse of the red stair connecting the floors and wings"
        }
      ],
      "captions": "side"
    },
    {
      "type": "cols",
      "layout": "side-wide",
      "project": "bowtie-library",
      "headline": "Worm's-eye view from the entrance",
      "images": [
        {
          "src": "images/bowtie-library/exterior-hand.png",
          "caption": "My drawing: Rhino linework and shadows, toned in Illustrator"
        },
        {
          "src": "images/bowtie-library/exterior-ai.jpg",
          "caption": "Rendered using AI from my drawing: approaching the entrance, the bowtie wings fan out overhead"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "side-wide",
      "project": "bowtie-library",
      "headline": "Inside the maker space",
      "images": [
        {
          "src": "images/bowtie-library/makerspace-drawing.jpg",
          "caption": "My drawing: Rhino linework and shadows, toned in Illustrator"
        },
        {
          "src": "images/bowtie-library/makerspace-ai.jpg",
          "caption": "Rendered using AI from my drawing: bright colors fill the maker space, tucked into the treeline to spark creativity"
        }
      ]
    },
    {
      "type": "opener",
      "project": "lending-pavilion",
      "concept": "Lend what you can, borrow what you need",
      "meta": [
        [
          "Year",
          "2026"
        ],
        [
          "Context",
          "Arch 102, CCSF"
        ],
        [
          "Site",
          "Central Park, New York"
        ],
        [
          "Tools",
          "Rhino, Adobe Creative Suite, AI rendering"
        ]
      ],
      "hero": {
        "src": "images/lending-pavilion/model-cover.jpg",
        "alt": "Paper study models of four pavilion modules"
      }
    },
    {
      "type": "cols",
      "layout": "callouts",
      "project": "lending-pavilion",
      "headline": "A modular pavilion for lending",
      "note": "The Lending Pavilion reimagines what it means to borrow: decentralized, community-driven and run on the honor system. Each parallelogram-shaped module is made of 60° and 120° angles, so modules can join into many shapes.",
      "images": [
        {
          "src": "images/lending-pavilion/render-seat.jpg",
          "alt": "Module rendering, seating side"
        },
        {
          "src": "images/lending-pavilion/render-shelves.jpg",
          "alt": "Module rendering, shelves side"
        }
      ],
      "callouts": [
        {
          "title": "Roof + siding",
          "text": "Glass-fiber-reinforced concrete forms a light, weather-resistant shell.",
          "image": 0,
          "at": [
            0.33,
            0.08
          ]
        },
        {
          "title": "Water management",
          "text": "The slanted roof sheds rain and snow toward a gutter and downspout.",
          "image": 1,
          "at": [
            0.5,
            0.16
          ]
        },
        {
          "title": "Seating",
          "text": "Wood slats line the seating area.",
          "image": 0,
          "at": [
            0.45,
            0.8
          ]
        },
        {
          "title": "Shelves",
          "text": "A mini library on the back, behind acrylic doors.",
          "image": 1,
          "at": [
            0.8,
            0.6
          ]
        }
      ],
      "marks": [
        {
          "image": 0,
          "at": [
            0.154,
            0.801
          ],
          "ends": [
            [
              0.362,
              0.768
            ],
            [
              0.362,
              0.83
            ]
          ],
          "r": 0.138,
          "label": "60°"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "wide-side",
      "project": "lending-pavilion",
      "headline": "Human scale, self-contained",
      "images": [
        {
          "src": "images/lending-pavilion/elevation-figure.png",
          "caption": "Elevation: each module seats two, and the roofline rises from 4'-6\" to 6'-0\" above the seat"
        },
        {
          "src": "images/lending-pavilion/section-shell.png",
          "caption": "Section: one folded shell holds the seat, the slanted roof and the shelves"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "nine",
      "project": "lending-pavilion",
      "headline": "One module, many configurations",
      "images": [
        {
          "src": "images/lending-pavilion/config-single.png",
          "caption": "Single"
        },
        {
          "src": "images/lending-pavilion/config-double.png",
          "caption": "Double"
        },
        {
          "src": "images/lending-pavilion/config-triple.png",
          "caption": "Triple"
        },
        {
          "src": "images/lending-pavilion/config-quad-connected.png",
          "caption": "Quadruple, connected"
        },
        {
          "src": "images/lending-pavilion/config-quad-bifurcated.png",
          "caption": "Quadruple, bifurcated"
        },
        {
          "src": "images/lending-pavilion/config-quintuple.png",
          "caption": "Quintuple"
        },
        {
          "src": "images/lending-pavilion/config-alternating.png",
          "caption": "Alternating"
        },
        {
          "src": "images/lending-pavilion/config-tunnel.png",
          "caption": "Tunnel"
        },
        {
          "src": "images/lending-pavilion/config-free-form.png",
          "caption": "Free form"
        }
      ],
      "sub": "Red lines show circulation. Different configurations let the pavilion adapt to its site and lending needs: some form private nooks, others open a passage through the middle."
    },
    {
      "type": "cols",
      "layout": "side-wide",
      "project": "lending-pavilion",
      "headline": "Book lending at the Bowtie Library",
      "images": [
        {
          "src": "images/lending-pavilion/pavilion-drawing.png",
          "caption": "My drawing: Rhino linework, toned in Illustrator"
        },
        {
          "src": "images/lending-pavilion/pavilion-ai.jpg",
          "caption": "Rendered using AI from my drawing: five modules around a sheltered center for browsing books"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "side-wide",
      "project": "lending-pavilion",
      "headline": "Sunscreen lending at Lasker Pool",
      "images": [
        {
          "src": "images/lending-pavilion/sunscreen-drawing.png",
          "caption": "My drawing: Rhino linework, toned in Illustrator"
        },
        {
          "src": "images/lending-pavilion/sunscreen-ai.jpg",
          "caption": "Rendered using AI from my drawing: three modules alternate direction, adding seating and private nooks"
        }
      ]
    },
    {
      "type": "opener",
      "project": "kitchen",
      "concept": "Renderings that turned connected choices into clear decisions",
      "meta": [
        [
          "Year",
          "2026"
        ],
        [
          "Client",
          "Family, St. Louis"
        ],
        [
          "Role",
          "Design direction, 3D model and renderings"
        ],
        [
          "Tools",
          "Rhino, AI rendering"
        ]
      ],
      "hero": {
        "src": "images/kitchen/final-direction.jpg",
        "alt": "Rendering of the final kitchen direction"
      }
    },
    {
      "type": "cols",
      "layout": "full",
      "project": "kitchen",
      "headline": "One model to test every option",
      "images": [
        {
          "src": "images/kitchen/model-plan-perspective.png",
          "alt": "Kitchen floor plan colored by walls, counters, upper cabinets and cooktop, beside a line perspective of the Rhino model",
          "caption": "I first built a 3D model of the kitchen in Rhino, then used it to generate renderings that tested different material combinations and layouts."
        }
      ]
    },
    {
      "type": "cols",
      "layout": "note-six",
      "project": "kitchen",
      "headline": "Six iterations to a decision",
      "note": "Every choice in this kitchen depended on the others. I grouped them into a few complete directions and rendered each one realistically, so the client could see how everything came together. Along the way, I proposed layout changes too, like opening the pantry into a third counter.",
      "images": [
        {
          "src": "images/kitchen/iteration-1.jpg",
          "caption": "Iteration 1: the client's original request"
        },
        {
          "src": "images/kitchen/iteration-2-marked.jpg",
          "caption": "Iteration 2: two-tone cabinets and a counter on the left side"
        },
        {
          "src": "images/kitchen/iteration-3-marked.jpg",
          "caption": "Iteration 3: solid upper cabinets, open cabinets above the fridge"
        },
        {
          "src": "images/kitchen/iteration-4-marked.jpg",
          "caption": "Iteration 4: blue lower cabinets"
        },
        {
          "src": "images/kitchen/iteration-5-marked.jpg",
          "caption": "Iteration 5: stainless steel appliances"
        },
        {
          "src": "images/kitchen/iteration-6-marked.jpg",
          "caption": "Final: beige uppers and island, oak lowers, a cooktop and an oven cabinet on the right"
        }
      ]
    },
    {
      "type": "opener",
      "project": "roster",
      "concept": "Turning community interactions into lasting organizational value",
      "meta": [
        [
          "Year",
          "2026"
        ],
        [
          "Role",
          "Co-founder, designer, engineer"
        ],
        [
          "Built with",
          "Next.js, Expo, Supabase, Stripe, Claude"
        ],
        [
          "Website",
          "rosterhq.ai",
          "https://rosterhq.ai"
        ]
      ],
      "hero": {
        "src": "images/roster/screen-events-impact.jpg",
        "alt": "Roster mobile app: events and their impact",
        "fit": "contain",
        "height": "74%"
      }
    },
    {
      "type": "idea",
      "project": "roster",
      "headline": "Great events, scattered records",
      "diagram": "roster-scatter",
      "kicker": "The problem",
      "note": "Community organizations run great events, but struggle to turn participation into lasting growth. Membership records, email subscriptions and in-person conversations end up scattered across spreadsheets, inboxes, QR codes and people's memories."
    },
    {
      "type": "idea",
      "project": "roster",
      "headline": "One record for every person, not a list for every tool",
      "diagram": "community-graph",
      "kicker": "Key design decision",
      "note": "Roster's Community Graph keeps one canonical record for every person, linking each interaction they have with the organization, from donations and volunteering to events and email. Organizations can see who's really involved, in what ways, and where there's room to deepen each relationship."
    },
    {
      "type": "cols",
      "layout": "full",
      "project": "roster",
      "wide": true,
      "headline": "From Holiday Stroll to organization growth",
      "sub": "One event on Hayes St, followed in person and in Roster.",
      "images": [
        {
          "src": "images/roster/holiday-stroll.jpg",
          "alt": "Map of the Holiday Stroll along three blocks of Hayes St: the event flyer, the HVNA booth and a merch QR code in person, linked to creating the event, tracking RSVPs and reviewing results in Roster"
        }
      ]
    },
    {
      "type": "cols",
      "layout": "wide-side",
      "project": "roster",
      "headline": "Who's involved, what's working, where to grow",
      "images": [
        {
          "src": "images/roster/screen-web.jpg",
          "caption": "Web dashboard: what's driving membership and subscriber growth",
          "alt": "Roster web dashboard for Linden Grove Community"
        },
        {
          "src": "images/roster/screen-app.jpg",
          "caption": "Mobile app: track community engagement, in real time",
          "alt": "Roster mobile app home screen"
        }
      ]
    },
    {
      "type": "closing",
      "id": "contact",
      "headline": "Thank you",
      "lines": [
        [
          "Email",
          "tony.h.liu@gmail.com",
          "mailto:tony.h.liu@gmail.com"
        ],
        [
          "Web",
          "github.com/thliu",
          "https://github.com/thliu"
        ],
        [
          "LinkedIn",
          "linkedin.com/in/thliu",
          "https://www.linkedin.com/in/thliu/"
        ]
      ]
    }
  ],
  "pdf": {
    "href": "tony-liu-portfolio.pdf?v=2026-12-15",
    "label": "Download PDF",
    "size": "PDF, 9.7 MB"
  }
};
