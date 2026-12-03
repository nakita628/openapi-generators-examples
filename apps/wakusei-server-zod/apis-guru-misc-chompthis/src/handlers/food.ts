import { os } from '@orpc/server'
import * as z from 'zod'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../components'

export const getFoodBrandedBarcodePhp = os
  .route({
    method: 'GET',
    path: '/food/branded/barcode.php',
    summary: 'Get a branded food item using a barcode',
    description:
      "## Get data for a branded food using the food's UPC/EAN barcode.\n\n**Example** \n> ```https://chompthis.com/api/v2/food/branded/barcode.php?api_key=API_KEY&code=CODE```\n\n**Tips**\n  * Read our **[Knowledge Base article](https://desk.zoho.com/portal/chompthis/kb/articles/im-having-trouble-getting-matches-for-barcodes-what-can-id-do)** for helpful tips and tricks.\n",
    successDescription: '**Valid** - Will return an object containing any matching foods. \n',
  })
  .input(z.object({ code: z.string() }))
  .output(BrandedFoodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodBrandedNamePhp = os
  .route({
    method: 'GET',
    path: '/food/branded/name.php',
    summary: 'Get a branded food item by name',
    description:
      "## Search for branded food items by name.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/name.php?api_key=API_KEY&name=NAME```\n\n**Tips**\n  * Get started by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
    successDescription: '**Valid** - Will return an object containing any matching foods. \n',
  })
  .input(
    z.object({
      name: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
          ]),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BrandedFoodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodBrandedSearchPhp = os
  .route({
    method: 'GET',
    path: '/food/branded/search.php',
    summary: 'Get data for branded food items using various search parameters',
    description:
      "## Search for branded food items using various parameters.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/search.php?api_key=API_KEY&brand=BRAND&country=COUNTRY&page=1```\n\n**Tips** \n  * Get started by using the **[Query Builder](https://chompthis.com/api/build.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
    successDescription: '**Valid** - Will return an object containing any matching foods. \n',
  })
  .input(
    z.object({
      allergen: z.string().exactOptional(),
      brand: z.string().exactOptional(),
      category: z.string().exactOptional(),
      country: z.string().exactOptional(),
      diet: z.enum(['Vegan', 'Vegetarian', 'Gluten Free']).exactOptional(),
      ingredient: z.string().exactOptional(),
      keyword: z.string().exactOptional(),
      mineral: z.string().exactOptional(),
      nutrient: z.string().exactOptional(),
      palm_oil: z.string().exactOptional(),
      trace: z.string().exactOptional(),
      vitamin: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
          ]),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BrandedFoodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodIngredientSearchPhp = os
  .route({
    method: 'GET',
    path: '/food/ingredient/search.php',
    summary: 'Get raw/generic food ingredient item(s)',
    description:
      "## Get data for a specific ingredient or a specific set of ingredients.\n\n**Example #1: Single Ingredient**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli```\n\n**Example #2: Set of Ingredients**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli,mashed potatoes,chicken drumstick```\n\n**Tips**\n  * Expose ingredient endpoints by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
    successDescription:
      '**Valid** - Will return an object containing any matching ingredient foods. \n',
  })
  .input(
    z.object({
      find: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        )
        .exactOptional(),
    }),
  )
  .output(IngredientObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
