import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodConverse: t.procedure
    .input(
      z.object({
        text: z.string().meta({ examples: ['donut recipes'] }),
        contextId: z
          .string()
          .meta({ examples: ['342938'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ answerText: z.string().min(1), media: z.array(z.object({})) })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodConverseSuggest: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['tell'] }),
        number: z
          .number()
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          suggests: z.object({
            _: z
              .array(z.object({ name: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
          words: z.array(z.object({})),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodCustomFoodsSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          customFoods: z
            .array(
              z.object({
                id: z.int(),
                imageUrl: z.string().min(1),
                price: z.number(),
                servings: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          number: z.int(),
          offset: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodDetect: t.procedure
    .output(
      z
        .object({
          annotations: z
            .array(
              z.object({
                annotation: z.string().min(1),
                image: z.string().min(1),
                tag: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesAnalyze: t.procedure
    .input(
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    )
    .output(
      z
        .object({
          category: z.object({ name: z.string().min(1), probability: z.number() }),
          nutrition: z.object({
            calories: z.object({
              confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
              standardDeviation: z.number(),
              unit: z.string().min(1),
              value: z.number(),
            }),
            carbs: z.object({
              confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
              standardDeviation: z.number(),
              unit: z.string().min(1),
              value: z.number(),
            }),
            fat: z.object({
              confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
              standardDeviation: z.number(),
              unit: z.string().min(1),
              value: z.number(),
            }),
            protein: z.object({
              confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
              standardDeviation: z.number(),
              unit: z.string().min(1),
              value: z.number(),
            }),
            recipesUsed: z.int(),
          }),
          recipes: z
            .array(
              z.object({
                id: z.int(),
                imageType: z.string().min(1),
                title: z.string().min(1),
                url: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesClassify: t.procedure
    .input(
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    )
    .output(
      z.object({ category: z.string().min(1), probability: z.number() }).meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsAutocomplete: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        metaInformation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            aisle: z.string().min(1).exactOptional(),
            id: z.int().exactOptional(),
            image: z.string().min(1),
            name: z.string().min(1),
            possibleUnits: z.array(z.string()).exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsGlycemicLoad: t.procedure
    .input(
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
        ingredients: z.array(z.string()),
      }),
    )
    .output(
      z
        .object({
          ingredients: z
            .array(
              z.object({
                glycemicIndex: z.number(),
                glycemicLoad: z.number(),
                id: z.int(),
                original: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalGlycemicLoad: z.number(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsMap: t.procedure
    .input(
      z
        .object({ ingredients: z.array(z.string()), servings: z.number() })
        .meta({ description: '' }),
    )
    .output(
      z
        .array(
          z.object({
            ingredientImage: z.string().min(1),
            meta: z.array(z.string()),
            original: z.string().min(1),
            originalName: z.string().min(1),
            products: z
              .array(z.object({ id: z.int(), title: z.string().min(1), upc: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        addChildren: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        minProteinPercent: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxProteinPercent: z
          .number()
          .meta({ examples: [90] })
          .exactOptional(),
        minFatPercent: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxFatPercent: z
          .number()
          .meta({ examples: [90] })
          .exactOptional(),
        minCarbsPercent: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbsPercent: z
          .number()
          .meta({ examples: [90] })
          .exactOptional(),
        metaInformation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['calories'] })
          .exactOptional(),
        sortDirection: z
          .string()
          .meta({ examples: ['asc'] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          number: z.int(),
          offset: z.int(),
          results: z
            .array(z.object({ id: z.int(), image: z.string().min(1), name: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalResults: z.int(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSubstitutes: t.procedure
    .input(z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) }))
    .output(
      z
        .object({
          ingredient: z.string().min(1),
          message: z.string().min(1),
          substitutes: z.array(z.string()),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdAmount: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [9266] }),
        nutrient: z.string().meta({ examples: ['protein'] }),
        target: z.number().meta({ examples: [2] }),
        unit: z
          .string()
          .meta({ examples: ['oz'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ amount: z.number(), unit: z.string().min(1) }).meta({ description: '' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdInformation: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [9266] }),
        amount: z
          .number()
          .meta({ examples: [150] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['grams'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          aisle: z.string().min(1),
          amount: z.number(),
          categoryPath: z.array(z.string()),
          consistency: z.string().min(1),
          estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
          id: z.int(),
          image: z.string().min(1),
          meta: z.array(z.object({})),
          name: z.string().min(1),
          nameClean: z.string().min(1),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
            nutrients: z
              .array(
                z.object({
                  amount: z.number(),
                  name: z.string().min(1),
                  percentOfDailyNeeds: z.number(),
                  unit: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            properties: z
              .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            weightPerServing: z.object({ amount: z.number(), unit: z.string().min(1) }),
          }),
          original: z.string().min(1),
          originalName: z.string().min(1),
          possibleUnits: z.array(z.string()),
          shoppingListUnits: z.array(z.string()),
          unit: z.string(),
          unitLong: z.string(),
          unitShort: z.string(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdSubstitutes: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1001] }) }))
    .output(
      z
        .object({
          ingredient: z.string().min(1),
          message: z.string().min(1),
          substitutes: z.array(z.string()),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodJokesRandom: t.procedure
    .output(z.object({ text: z.string().min(1) }).meta({ description: '' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        minCalories: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .number()
          .meta({ examples: [800] })
          .exactOptional(),
        minCarbs: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFat: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        addMenuItemInformation: z
          .union([z.literal(false), z.literal(true)])
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          menuItems: z
            .array(
              z.object({
                id: z.int(),
                image: z.string().min(1),
                imageType: z.string().min(1),
                restaurantChain: z.string().min(1),
                servings: z
                  .object({ number: z.number(), size: z.number(), unit: z.string().min(1) })
                  .exactOptional(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          number: z.int(),
          offset: z.int(),
          totalMenuItems: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSuggest: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .number()
          .min(1)
          .max(25)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          results: z
            .array(z.object({ id: z.int(), title: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsId: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [424571] }) }))
    .output(
      z
        .object({
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.string().exactOptional(),
          id: z.int(),
          imageType: z.string().min(1),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
            nutrients: z
              .array(
                z.object({
                  amount: z.number(),
                  name: z.string().min(1),
                  percentOfDailyNeeds: z.number(),
                  unit: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
          price: z.number().exactOptional(),
          restaurantChain: z.string().min(1),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number().exactOptional(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabel: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [342313] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabelPng: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [342313] }),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [1003464] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidgetPng: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [424571] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassify: t.procedure
    .input(
      z.object({
        locale: z
          .enum(['en_US', 'en_GB'])
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        plu_code: z.string(),
        title: z.string().min(1),
        upc: z.string(),
      }),
    )
    .output(
      z
        .object({
          breadcrumbs: z.array(z.string()),
          category: z.string().min(1),
          cleanTitle: z.string().min(1),
          image: z.string().min(1),
          usdaCode: z.int(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassifyBatch: t.procedure
    .input(
      z.object({
        locale: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        body: z
          .array(z.object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() }))
          .min(0)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: '' }),
      }),
    )
    .output(
      z
        .array(
          z.object({
            breadcrumbs: z.array(z.string()),
            category: z.string().min(1),
            cleanTitle: z.string().min(1),
            image: z.string().min(1),
            usdaCode: z.int(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        minCalories: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .number()
          .meta({ examples: [800] })
          .exactOptional(),
        minCarbs: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFat: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        addProductInformation: z
          .union([z.literal(false), z.literal(true)])
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          number: z.int(),
          offset: z.int(),
          products: z
            .array(
              z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalProducts: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSuggest: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .int()
          .min(1)
          .max(25)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          results: z
            .array(z.object({ id: z.int(), title: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpc: t.procedure
    .input(z.object({ upc: z.number().meta({ examples: [41631000564] }) }))
    .output(
      z
        .object({
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.string().min(1),
          id: z.int(),
          imageType: z.string().min(1),
          importantBadges: z.array(z.string()),
          ingredientCount: z.int().exactOptional(),
          ingredientList: z.string().min(1),
          ingredients: z
            .array(
              z.object({
                description: z.any().exactOptional(),
                name: z.string(),
                safety_level: z.any().exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
            nutrients: z
              .array(
                z.object({
                  amount: z.number(),
                  name: z.string().min(1),
                  percentOfDailyNeeds: z.number(),
                  unit: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
          price: z.number(),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpcComparable: t.procedure
    .input(z.object({ upc: z.number().meta({ examples: [33698816271] }) }))
    .output(
      z
        .object({
          comparableProducts: z.object({
            calories: z.array(z.object({})),
            likes: z.array(z.object({})),
            price: z.array(z.object({})),
            protein: z
              .array(
                z.object({
                  difference: z.number(),
                  id: z.int(),
                  image: z.string().min(1),
                  title: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            spoonacularScore: z
              .array(
                z.object({
                  difference: z.number(),
                  id: z.int(),
                  image: z.string().min(1),
                  title: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            sugar: z.array(z.object({})),
          }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsId: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [22347] }) }))
    .output(
      z
        .object({
          aisle: z.string().min(1),
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.any().exactOptional(),
          id: z.int(),
          imageType: z.string().min(1),
          importantBadges: z.array(z.string()),
          ingredientCount: z.int(),
          ingredientList: z.string().min(1),
          ingredients: z
            .array(
              z.object({
                description: z.any().exactOptional(),
                name: z.string().min(1),
                safety_level: z.any().exactOptional(),
              }),
            )
            .min(0),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
            nutrients: z
              .array(
                z.object({
                  amount: z.number(),
                  name: z.string().min(1),
                  percentOfDailyNeeds: z.number(),
                  unit: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
          price: z.number(),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabel: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [22347] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabelPng: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [22347] }),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [7657] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidgetPng: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [7657] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodRestaurantsSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['beach cafe'] })
          .exactOptional(),
        lat: z
          .number()
          .meta({ examples: [37.7786357] })
          .exactOptional(),
        lng: z
          .number()
          .meta({ examples: [-122.3918135] })
          .exactOptional(),
        distance: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        budget: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        'min-rating': z
          .number()
          .meta({ examples: [4.4] })
          .exactOptional(),
        'is-open': z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['distance'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        restaurants: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              address: z
                .object({
                  city: z.string().exactOptional(),
                  country: z.string().exactOptional(),
                  lat: z.number().exactOptional(),
                  latitude: z.number().exactOptional(),
                  lon: z.number().exactOptional(),
                  longitude: z.number().exactOptional(),
                  state: z.string().exactOptional(),
                  street_addr: z.string().exactOptional(),
                  street_addr_2: z.string().exactOptional(),
                  zipcode: z.string().exactOptional(),
                })
                .exactOptional(),
              aggregated_rating_count: z.int().exactOptional(),
              cuisines: z.array(z.string()).exactOptional(),
              delivery_enabled: z.boolean().exactOptional(),
              description: z.string().exactOptional(),
              dollar_signs: z.int().exactOptional(),
              food_photos: z.array(z.string()).exactOptional(),
              is_open: z.boolean().exactOptional(),
              local_hours: z
                .object({
                  delivery: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  dine_in: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  operational: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  pickup: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              logo_photos: z.array(z.string()).exactOptional(),
              miles: z.number().exactOptional(),
              name: z.string().exactOptional(),
              offers_first_party_delivery: z.boolean().exactOptional(),
              offers_third_party_delivery: z.boolean().exactOptional(),
              phone_number: z.int().exactOptional(),
              pickup_enabled: z.boolean().exactOptional(),
              store_photos: z.array(z.object({})).exactOptional(),
              type: z.string().exactOptional(),
              weighted_rating_value: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSearch: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['apple'] }),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          limit: z.int(),
          offset: z.int(),
          query: z.string().min(1),
          searchResults: z
            .array(
              z.object({
                name: z.string().min(1),
                results: z
                  .array(
                    z.object({
                      content: z.string().min(0).nullable(),
                      id: z.string(),
                      image: z.string().min(1).nullable(),
                      link: z.string().min(1).nullable(),
                      name: z.string().min(1),
                      relevance: z.number(),
                      type: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                totalResults: z.int(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalResults: z.int(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSiteSearch: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['past'] }) }))
    .output(
      z
        .object({
          Articles: z
            .array(
              z.object({
                dataPoints: z.array(z.object({})).exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          'Grocery Products': z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          'Menu Items': z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          Recipes: z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodTriviaRandom: t.procedure
    .output(z.object({ text: z.string().min(1) }).meta({ description: '' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodVideosSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['main course'] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        diet: z
          .string()
          .meta({ examples: ['vegetarian'] })
          .exactOptional(),
        includeIngredients: z
          .string()
          .meta({ examples: ['tomato,cheese'] })
          .exactOptional(),
        excludeIngredients: z
          .string()
          .meta({ examples: ['eggs'] })
          .exactOptional(),
        minLength: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxLength: z
          .number()
          .meta({ examples: [999] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          totalResults: z.int(),
          videos: z
            .array(
              z.object({
                length: z.int(),
                rating: z.number(),
                shortTitle: z.string().min(1),
                thumbnail: z.string().min(1),
                title: z.string().min(1),
                views: z.int(),
                youTubeId: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDescription: t.procedure
    .input(z.object({ wine: z.string().meta({ examples: ['merlot'] }) }))
    .output(z.object({ wineDescription: z.string().min(1) }).meta({ description: '' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDishes: t.procedure
    .input(z.object({ wine: z.string().meta({ examples: ['malbec'] }) }))
    .output(
      z
        .object({ pairings: z.array(z.string()), text: z.string().min(1) })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWinePairing: t.procedure
    .input(
      z.object({
        food: z.string().meta({ examples: ['steak'] }),
        maxPrice: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          pairedWines: z.array(z.string()),
          pairingText: z.string().min(1),
          productMatches: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.any().exactOptional(),
                id: z.int(),
                imageUrl: z.string().min(1),
                link: z.string().min(1),
                price: z.string().min(1),
                ratingCount: z.int(),
                score: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineRecommendation: t.procedure
    .input(
      z.object({
        wine: z.string().meta({ examples: ['merlot'] }),
        maxPrice: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        minRating: z
          .number()
          .meta({ examples: [0.7] })
          .exactOptional(),
        number: z
          .number()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [3] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          recommendedWines: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.string().min(1),
                id: z.int(),
                imageUrl: z.string().min(1),
                link: z.string().min(1),
                price: z.string().min(1),
                ratingCount: z.int(),
                score: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalFound: z.int(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
