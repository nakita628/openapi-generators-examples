import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'hasfake?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHArtworkSchema).array()),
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
      type({
        artwork: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'month?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHBugSchema).array()),
  getNhBugsBug: oc
    .route({
      method: 'GET',
      path: '/nh/bugs/{bug}',
      summary: 'Single New Horizons bug',
      description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the bug.',
    })
    .input(
      type({
        bug: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'category?': type(
          "'Tops' | 'Bottoms' | 'Dress-up' | 'Headwear' | 'Accessories' | 'Socks' | 'Shoes' | 'Bags' | 'Umbrellas'",
        ),
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'style?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Active' | 'Cool' | 'Cute' | 'Elegant' | 'Gorgeous' | 'Simple'").array(),
        ),
        'labeltheme?': type(
          "'Comfy' | 'Everyday' | 'Fairy tale' | 'Formal' | 'Goth' | 'Outdoorsy' | 'Party' | 'Sporty' | 'Theatrical' | 'Vacation' | 'Work'",
        ),
        'excludedetails?': type('string'),
      }),
    )
    .output(type(NHClothingSchema).array()),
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
      type({
        clothing: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'date?': type('string'),
        'year?': type('string'),
        'month?': type('string'),
        'day?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHEventSchema).array()),
  getNhFish: oc
    .route({
      method: 'GET',
      path: '/nh/fish',
      summary: 'All New Horizons fish',
      description: 'Get a list of all fish and their details in *New Horizons*.',
      successDescription: 'A JSON array of fish.',
    })
    .input(
      type({
        'month?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHFishSchema).array()),
  getNhFishFish: oc
    .route({
      method: 'GET',
      path: '/nh/fish/{fish}',
      summary: 'Single New Horizons fish',
      description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the fish.',
    })
    .input(
      type({
        fish: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHFossilGroupWithIndividualFossilsNoMatchedSchema).array()),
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
      type({
        fossil: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHFossilGroupSchema).array()),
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
      type({
        fossil_group: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHIndividualFossilSchema).array()),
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
      type({
        fossil: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'category?': type("'Housewares' | 'Miscellaneous' | 'Wall-mounted'"),
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'excludedetails?': type('string'),
      }),
    )
    .output(type(NHFurnitureSchema).array()),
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
      type({
        furniture: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'excludedetails?': type('string'),
      }),
    )
    .output(type(NHInteriorSchema).array()),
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
      type({
        item: type('string'),
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'excludedetails?': type('string') }))
    .output(type(NHItemSchema).array()),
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
      type({
        item: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'excludedetails?': type('string') }))
    .output(type(NHPhotoSchema).array()),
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
      type({
        item: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'material?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHRecipeSchema).array()),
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
      type({
        item: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'month?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NHSeaCreatureSchema).array()),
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
      type({
        sea_creature: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'excludedetails?': type('string') }))
    .output(type(NHToolSchema).array()),
  getNhToolsTool: oc
    .route({
      method: 'GET',
      path: '/nh/tools/{tool}',
      summary: 'Single New Horizons tool',
      description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
      successDescription: 'A JSON object describing the tool.',
    })
    .input(
      type({
        tool: type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'name?': type('string'),
        'species?': type.enumerated(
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
        ),
        'personality?': type(
          "'lazy' | 'jock' | 'cranky' | 'smug' | 'normal' | 'peppy' | 'snooty' | 'sisterly'",
        ),
        'game?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
          ).array(),
        ),
        'birthmonth?': type('string'),
        'birthday?': type('string'),
        'nhdetails?': type('string'),
        'excludedetails?': type('string'),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(VillagerSchema).array()),
}
