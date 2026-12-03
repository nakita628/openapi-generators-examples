import { os } from '@orpc/server'
import * as v from 'valibot'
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
} from '../components'

export const getNhArt = os
  .route({
    method: 'GET',
    path: '/nh/art',
    summary: 'All New Horizons artwork',
    description: 'Get a list of all artwork and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of artwork.',
  })
  .input(
    v.object({
      hasfake: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHArtworkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhArtArtwork = os
  .route({
    method: 'GET',
    path: '/nh/art/{artwork}',
    summary: 'Single New Horizons artwork',
    description:
      'Retrieve information about a specific artwork in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the artwork.',
  })
  .input(
    v.object({
      artwork: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHArtworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhBugs = os
  .route({
    method: 'GET',
    path: '/nh/bugs',
    summary: 'All New Horizons bugs',
    description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of bugs.',
  })
  .input(
    v.object({
      month: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHBugSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhBugsBug = os
  .route({
    method: 'GET',
    path: '/nh/bugs/{bug}',
    summary: 'Single New Horizons bug',
    description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the bug.',
  })
  .input(
    v.object({
      bug: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHBugSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhClothing = os
  .route({
    method: 'GET',
    path: '/nh/clothing',
    summary: 'All New Horizons clothing',
    description:
      'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of clothing.',
  })
  .input(
    v.object({
      category: v.optional(
        v.picklist([
          'Tops',
          'Bottoms',
          'Dress-up',
          'Headwear',
          'Accessories',
          'Socks',
          'Shoes',
          'Bags',
          'Umbrellas',
        ]),
      ),
      color: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
      ),
      style: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
        ),
      ),
      labeltheme: v.optional(
        v.picklist([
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
        ]),
      ),
      excludedetails: v.optional(v.string()),
    }),
  )
  .output(v.array(NHClothingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhClothingClothing = os
  .route({
    method: 'GET',
    path: '/nh/clothing/{clothing}',
    summary: 'Single New Horizons clothing',
    description:
      'Retrieve information about a specific clothing item in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the clothing.',
  })
  .input(
    v.object({
      clothing: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHClothingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhEvents = os
  .route({
    method: 'GET',
    path: '/nh/events',
    summary: 'All New Horizons events',
    description:
      'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
    successDescription: 'A JSON array of events.',
  })
  .input(
    v.object({
      date: v.optional(v.string()),
      year: v.optional(v.string()),
      month: v.optional(v.string()),
      day: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFish = os
  .route({
    method: 'GET',
    path: '/nh/fish',
    summary: 'All New Horizons fish',
    description: 'Get a list of all fish and their details in *New Horizons*.',
    successDescription: 'A JSON array of fish.',
  })
  .input(
    v.object({
      month: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHFishSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFishFish = os
  .route({
    method: 'GET',
    path: '/nh/fish/{fish}',
    summary: 'Single New Horizons fish',
    description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the fish.',
  })
  .input(
    v.object({
      fish: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHFishSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsAll = os
  .route({
    method: 'GET',
    path: '/nh/fossils/all',
    summary: 'All New Horizons fossil groups or individual fossil',
    description:
      'Get a list of all the fossil groups with their respective individual fossils in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of fossil groups.',
  })
  .input(
    v.object({
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsAllFossil = os
  .route({
    method: 'GET',
    path: '/nh/fossils/all/{fossil}',
    summary: 'Single New Horizons fossil group with individual fossils',
    description:
      'Retrieve information about a specific fossil group with their respective individual fossils in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the fossil group.',
  })
  .input(
    v.object({
      fossil: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHFossilGroupWithIndividualFossilsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsGroups = os
  .route({
    method: 'GET',
    path: '/nh/fossils/groups',
    summary: 'All New Horizons fossil groups',
    description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of fossil groups.',
  })
  .input(
    v.object({
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHFossilGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsGroupsFossilGroup = os
  .route({
    method: 'GET',
    path: '/nh/fossils/groups/{fossil_group}',
    summary: 'Single New Horizons fossil group',
    description:
      'Retrieve information about a specific fossil group in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the fossil group.',
  })
  .input(
    v.object({
      fossil_group: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHFossilGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsIndividuals = os
  .route({
    method: 'GET',
    path: '/nh/fossils/individuals',
    summary: 'All New Horizons fossils',
    description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of individual fossils.',
  })
  .input(
    v.object({
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHIndividualFossilSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFossilsIndividualsFossil = os
  .route({
    method: 'GET',
    path: '/nh/fossils/individuals/{fossil}',
    summary: 'Single New Horizons fossil',
    description:
      'Retrieve information about a specific individual fossil in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the individual fossil.',
  })
  .input(
    v.object({
      fossil: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHIndividualFossilSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFurniture = os
  .route({
    method: 'GET',
    path: '/nh/furniture',
    summary: 'All New Horizons furniture',
    description:
      'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of furniture.',
  })
  .input(
    v.object({
      category: v.optional(v.picklist(['Housewares', 'Miscellaneous', 'Wall-mounted'])),
      color: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
      ),
      excludedetails: v.optional(v.string()),
    }),
  )
  .output(v.array(NHFurnitureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhFurnitureFurniture = os
  .route({
    method: 'GET',
    path: '/nh/furniture/{furniture}',
    summary: 'Single New Horizons furniture',
    description:
      'Retrieve information about a specific furniture in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the furniture.',
  })
  .input(
    v.object({
      furniture: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHFurnitureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhInterior = os
  .route({
    method: 'GET',
    path: '/nh/interior',
    summary: 'All New Horizons interior items',
    description:
      'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of interior items.',
  })
  .input(
    v.object({
      color: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
      ),
      excludedetails: v.optional(v.string()),
    }),
  )
  .output(v.array(NHInteriorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhInteriorItem = os
  .route({
    method: 'GET',
    path: '/nh/interior/{item}',
    summary: 'Single New Horizons interior item',
    description:
      'Retrieve information about a specific interior item in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the interior item.',
  })
  .input(
    v.object({
      item: v.string(),
      color: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
      ),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHInteriorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhItems = os
  .route({
    method: 'GET',
    path: '/nh/items',
    summary: 'Miscellaneous New Horizons items',
    description:
      'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of items.',
  })
  .input(v.object({ excludedetails: v.optional(v.string()) }))
  .output(v.array(NHItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhItemsItem = os
  .route({
    method: 'GET',
    path: '/nh/items/{item}',
    summary: 'Single New Horizons miscellaneous item',
    description:
      'Retrieve information about a miscellaneous item (such as materials, star fragments, fruits, fences, and plants) in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the item.',
  })
  .input(
    v.object({
      item: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhPhotos = os
  .route({
    method: 'GET',
    path: '/nh/photos',
    summary: 'All New Horizons photos and posters',
    description:
      'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of photos and posters.',
  })
  .input(v.object({ excludedetails: v.optional(v.string()) }))
  .output(v.array(NHPhotoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhPhotosItem = os
  .route({
    method: 'GET',
    path: '/nh/photos/{item}',
    summary: 'Single New Horizons photo or poster',
    description:
      'Retrieve information about a character photo or poster in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the photo or poster.',
  })
  .input(
    v.object({
      item: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHPhotoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhRecipes = os
  .route({
    method: 'GET',
    path: '/nh/recipes',
    summary: 'All New Horizons recipes',
    description: 'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of recipes.',
  })
  .input(
    v.object({
      material: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHRecipeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhRecipesItem = os
  .route({
    method: 'GET',
    path: '/nh/recipes/{item}',
    summary: 'Single New Horizons recipe',
    description: 'Retrieve information about a specific recipe in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the recipe.',
  })
  .input(
    v.object({
      item: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHRecipeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhSea = os
  .route({
    method: 'GET',
    path: '/nh/sea',
    summary: 'All New Horizons sea creatures',
    description:
      'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of sea creatures.',
  })
  .input(
    v.object({
      month: v.optional(v.string()),
      excludedetails: v.optional(v.string()),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NHSeaCreatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhSeaSeaCreature = os
  .route({
    method: 'GET',
    path: '/nh/sea/{sea_creature}',
    summary: 'Single New Horizons sea creature',
    description:
      'Retrieve information about a specific sea creature in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the sea creature.',
  })
  .input(
    v.object({
      sea_creature: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHSeaCreatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhTools = os
  .route({
    method: 'GET',
    path: '/nh/tools',
    summary: 'All New Horizons tools',
    description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON array of interior items.',
  })
  .input(v.object({ excludedetails: v.optional(v.string()) }))
  .output(v.array(NHToolSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNhToolsTool = os
  .route({
    method: 'GET',
    path: '/nh/tools/{tool}',
    summary: 'Single New Horizons tool',
    description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
    successDescription: 'A JSON object describing the tool.',
  })
  .input(
    v.object({
      tool: v.string(),
      thumbsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(NHToolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
