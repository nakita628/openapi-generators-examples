import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsNoMatchedSchema,
  NHFossilGroupWithIndividualFossilsSchema,
  NHFurnitureSchema,
  NHIndividualFossilSchema,
  NHInteriorSchema,
  NHItemSchema,
  NHPhotoSchema,
  NHRecipeSchema,
  NHSeaCreatureSchema,
  NHToolSchema,
  VillagerSchema,
} from './components'

export const contract = {
  getNhArt: oc
    .route({
      method: 'GET',
      path: '/nh/art',
      summary: 'All New Horizons artwork',
      description:
        'Get a list of all artwork and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of artwork.',
    })
    .input(
      z.object({
        hasfake: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHArtworkSchema)),
  getNhArtArtwork: oc
    .route({
      method: 'GET',
      path: '/nh/art/{artwork}',
      summary: 'Single New Horizons artwork',
      description:
        'Retrieve information about a specific artwork in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the artwork.',
    })
    .input(
      z.object({
        artwork: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHArtworkSchema),
  getNhBugs: oc
    .route({
      method: 'GET',
      path: '/nh/bugs',
      summary: 'All New Horizons bugs',
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of bugs.',
    })
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHBugSchema)),
  getNhBugsBug: oc
    .route({
      method: 'GET',
      path: '/nh/bugs/{bug}',
      summary: 'Single New Horizons bug',
      description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the bug.',
    })
    .input(
      z.object({
        bug: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHBugSchema),
  getNhClothing: oc
    .route({
      method: 'GET',
      path: '/nh/clothing',
      summary: 'All New Horizons clothing',
      description:
        'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of clothing.',
    })
    .input(
      z.object({
        category: z
          .enum([
            'Tops',
            'Bottoms',
            'Dress-up',
            'Headwear',
            'Accessories',
            'Socks',
            'Shoes',
            'Bags',
            'Umbrellas',
          ])
          .exactOptional(),
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        style: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
          )
          .exactOptional(),
        labeltheme: z
          .enum([
            'Comfy',
            'Everyday',
            'Fairy tale',
            'Formal',
            'Goth',
            'Outdoorsy',
            'Party',
            'Sporty',
            'Theatrical',
            'Vacation',
            'Work',
          ])
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHClothingSchema)),
  getNhClothingClothing: oc
    .route({
      method: 'GET',
      path: '/nh/clothing/{clothing}',
      summary: 'Single New Horizons clothing',
      description:
        'Retrieve information about a specific clothing item in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the clothing.',
    })
    .input(
      z.object({
        clothing: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHClothingSchema),
  getNhEvents: oc
    .route({
      method: 'GET',
      path: '/nh/events',
      summary: 'All New Horizons events',
      description:
        'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
      successDescription: 'A JSON array of events.',
    })
    .input(
      z.object({
        date: z.string().exactOptional(),
        year: z.string().exactOptional(),
        month: z.string().exactOptional(),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHEventSchema)),
  getNhFish: oc
    .route({
      method: 'GET',
      path: '/nh/fish',
      summary: 'All New Horizons fish',
      description: 'Get a list of all fish and their details in *New Horizons*.',
      successDescription: 'A JSON array of fish.',
    })
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHFishSchema)),
  getNhFishFish: oc
    .route({
      method: 'GET',
      path: '/nh/fish/{fish}',
      summary: 'Single New Horizons fish',
      description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the fish.',
    })
    .input(
      z.object({
        fish: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHFishSchema),
  getNhFossilsAll: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/all',
      summary: 'All New Horizons fossil groups or individual fossil',
      description:
        'Get a list of all the fossil groups with their respective individual fossils in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of fossil groups.',
    })
    .input(
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema)),
  getNhFossilsAllFossil: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/all/{fossil}',
      summary: 'Single New Horizons fossil group with individual fossils',
      description:
        'Retrieve information about a specific fossil group with their respective individual fossils in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the fossil group.',
    })
    .input(
      z.object({
        fossil: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHFossilGroupWithIndividualFossilsSchema),
  getNhFossilsGroups: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/groups',
      summary: 'All New Horizons fossil groups',
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of fossil groups.',
    })
    .input(
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHFossilGroupSchema)),
  getNhFossilsGroupsFossilGroup: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/groups/{fossil_group}',
      summary: 'Single New Horizons fossil group',
      description:
        'Retrieve information about a specific fossil group in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the fossil group.',
    })
    .input(
      z.object({
        fossil_group: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHFossilGroupSchema),
  getNhFossilsIndividuals: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/individuals',
      summary: 'All New Horizons fossils',
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of individual fossils.',
    })
    .input(
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHIndividualFossilSchema)),
  getNhFossilsIndividualsFossil: oc
    .route({
      method: 'GET',
      path: '/nh/fossils/individuals/{fossil}',
      summary: 'Single New Horizons fossil',
      description:
        'Retrieve information about a specific individual fossil in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the individual fossil.',
    })
    .input(
      z.object({
        fossil: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHIndividualFossilSchema),
  getNhFurniture: oc
    .route({
      method: 'GET',
      path: '/nh/furniture',
      summary: 'All New Horizons furniture',
      description:
        'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of furniture.',
    })
    .input(
      z.object({
        category: z.enum(['Housewares', 'Miscellaneous', 'Wall-mounted']).exactOptional(),
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHFurnitureSchema)),
  getNhFurnitureFurniture: oc
    .route({
      method: 'GET',
      path: '/nh/furniture/{furniture}',
      summary: 'Single New Horizons furniture',
      description:
        'Retrieve information about a specific furniture in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the furniture.',
    })
    .input(
      z.object({
        furniture: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHFurnitureSchema),
  getNhInterior: oc
    .route({
      method: 'GET',
      path: '/nh/interior',
      summary: 'All New Horizons interior items',
      description:
        'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of interior items.',
    })
    .input(
      z.object({
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHInteriorSchema)),
  getNhInteriorItem: oc
    .route({
      method: 'GET',
      path: '/nh/interior/{item}',
      summary: 'Single New Horizons interior item',
      description:
        'Retrieve information about a specific interior item in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the interior item.',
    })
    .input(
      z.object({
        item: z.string(),
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHInteriorSchema),
  getNhItems: oc
    .route({
      method: 'GET',
      path: '/nh/items',
      summary: 'Miscellaneous New Horizons items',
      description:
        'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of items.',
    })
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHItemSchema)),
  getNhItemsItem: oc
    .route({
      method: 'GET',
      path: '/nh/items/{item}',
      summary: 'Single New Horizons miscellaneous item',
      description:
        'Retrieve information about a miscellaneous item (such as materials, star fragments, fruits, fences, and plants) in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the item.',
    })
    .input(
      z.object({
        item: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHItemSchema),
  getNhPhotos: oc
    .route({
      method: 'GET',
      path: '/nh/photos',
      summary: 'All New Horizons photos and posters',
      description:
        'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of photos and posters.',
    })
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHPhotoSchema)),
  getNhPhotosItem: oc
    .route({
      method: 'GET',
      path: '/nh/photos/{item}',
      summary: 'Single New Horizons photo or poster',
      description:
        'Retrieve information about a character photo or poster in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the photo or poster.',
    })
    .input(
      z.object({
        item: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHPhotoSchema),
  getNhRecipes: oc
    .route({
      method: 'GET',
      path: '/nh/recipes',
      summary: 'All New Horizons recipes',
      description:
        'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of recipes.',
    })
    .input(
      z.object({
        material: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHRecipeSchema)),
  getNhRecipesItem: oc
    .route({
      method: 'GET',
      path: '/nh/recipes/{item}',
      summary: 'Single New Horizons recipe',
      description:
        'Retrieve information about a specific recipe in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the recipe.',
    })
    .input(
      z.object({
        item: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHRecipeSchema),
  getNhSea: oc
    .route({
      method: 'GET',
      path: '/nh/sea',
      summary: 'All New Horizons sea creatures',
      description:
        'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of sea creatures.',
    })
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(NHSeaCreatureSchema)),
  getNhSeaSeaCreature: oc
    .route({
      method: 'GET',
      path: '/nh/sea/{sea_creature}',
      summary: 'Single New Horizons sea creature',
      description:
        'Retrieve information about a specific sea creature in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the sea creature.',
    })
    .input(
      z.object({
        sea_creature: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHSeaCreatureSchema),
  getNhTools: oc
    .route({
      method: 'GET',
      path: '/nh/tools',
      summary: 'All New Horizons tools',
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON array of interior items.',
    })
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHToolSchema)),
  getNhToolsTool: oc
    .route({
      method: 'GET',
      path: '/nh/tools/{tool}',
      summary: 'Single New Horizons tool',
      description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the tool.',
    })
    .input(
      z.object({
        tool: z.string(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(NHToolSchema),
  getVillagers: oc
    .route({
      method: 'GET',
      path: '/villagers',
      summary: 'Villagers',
      description:
        'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
      successDescription: 'A JSON array of villagers.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        species: z
          .enum([
            'alligator',
            'anteater',
            'bear',
            'bird',
            'bull',
            'cat',
            'cub',
            'chicken',
            'cow',
            'deer',
            'dog',
            'duck',
            'eagle',
            'elephant',
            'frog',
            'goat',
            'gorilla',
            'hamster',
            'hippo',
            'horse',
            'koala',
            'kangaroo',
            'lion',
            'monkey',
            'mouse',
            'octopus',
            'ostrich',
            'penguin',
            'pig',
            'rabbit',
            'rhino',
            'sheep',
            'squirrel',
            'tiger',
            'wolf',
          ])
          .exactOptional(),
        personality: z
          .enum(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly'])
          .exactOptional(),
        game: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
            ),
          )
          .exactOptional(),
        birthmonth: z.string().exactOptional(),
        birthday: z.string().exactOptional(),
        nhdetails: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(VillagerSchema)),
}
