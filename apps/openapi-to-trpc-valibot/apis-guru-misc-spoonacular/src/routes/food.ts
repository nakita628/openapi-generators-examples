import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodConverse: t.procedure
    .input(
      v.object({
        text: v.pipe(v.string(), v.metadata({ examples: ['donut recipes'] })),
        contextId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['342938'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          answerText: v.pipe(v.string(), v.minCodePoints(1)),
          media: v.array(v.partial(v.object({}))),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodConverseSuggest: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['tell'] })),
        number: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          suggests: v.object({
            _: v.pipe(
              v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
          words: v.array(v.partial(v.object({}))),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodCustomFoodsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          customFoods: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                price: v.number(),
                servings: v.number(),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          number: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          type: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodDetect: t.procedure
    .output(
      v.pipe(
        v.object({
          annotations: v.pipe(
            v.array(
              v.object({
                annotation: v.pipe(v.string(), v.minCodePoints(1)),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                tag: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesAnalyze: t.procedure
    .input(
      v.object({
        imageUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          category: v.object({
            name: v.pipe(v.string(), v.minCodePoints(1)),
            probability: v.number(),
          }),
          nutrition: v.object({
            calories: v.object({
              confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
              standardDeviation: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
              value: v.number(),
            }),
            carbs: v.object({
              confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
              standardDeviation: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
              value: v.number(),
            }),
            fat: v.object({
              confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
              standardDeviation: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
              value: v.number(),
            }),
            protein: v.object({
              confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
              standardDeviation: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
              value: v.number(),
            }),
            recipesUsed: v.pipe(v.number(), v.integer()),
          }),
          recipes: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                imageType: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
                url: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesClassify: t.procedure
    .input(
      v.object({
        imageUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ category: v.pipe(v.string(), v.minCodePoints(1)), probability: v.number() }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsAutocomplete: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        metaInformation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
        language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              aisle: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
              id: v.optional(v.pipe(v.number(), v.integer())),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              possibleUnits: v.optional(v.array(v.string())),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsGlycemicLoad: t.procedure
    .input(
      v.object({
        language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
        ingredients: v.array(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          ingredients: v.pipe(
            v.array(
              v.object({
                glycemicIndex: v.number(),
                glycemicLoad: v.number(),
                id: v.pipe(v.number(), v.integer()),
                original: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalGlycemicLoad: v.number(),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsMap: t.procedure
    .input(
      v.pipe(
        v.object({ ingredients: v.array(v.string()), servings: v.number() }),
        v.description(''),
      ),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              ingredientImage: v.pipe(v.string(), v.minCodePoints(1)),
              meta: v.array(v.string()),
              original: v.pipe(v.string(), v.minCodePoints(1)),
              originalName: v.pipe(v.string(), v.minCodePoints(1)),
              products: v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    title: v.pipe(v.string(), v.minCodePoints(1)),
                    upc: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        addChildren: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        minProteinPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxProteinPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [90] }))),
        minFatPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxFatPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [90] }))),
        minCarbsPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxCarbsPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [90] }))),
        metaInformation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
        sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          number: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          results: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalResults: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSubstitutes: t.procedure
    .input(v.object({ ingredientName: v.pipe(v.string(), v.metadata({ examples: ['butter'] })) }))
    .output(
      v.pipe(
        v.object({
          ingredient: v.pipe(v.string(), v.minCodePoints(1)),
          message: v.pipe(v.string(), v.minCodePoints(1)),
          substitutes: v.array(v.string()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdAmount: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [9266] })),
        nutrient: v.pipe(v.string(), v.metadata({ examples: ['protein'] })),
        target: v.pipe(v.number(), v.metadata({ examples: [2] })),
        unit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['oz'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ amount: v.number(), unit: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdInformation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [9266] })),
        amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [150] }))),
        unit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['grams'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aisle: v.pipe(v.string(), v.minCodePoints(1)),
          amount: v.number(),
          categoryPath: v.array(v.string()),
          consistency: v.pipe(v.string(), v.minCodePoints(1)),
          estimatedCost: v.object({
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          meta: v.array(v.object({})),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          nameClean: v.pipe(v.string(), v.minCodePoints(1)),
          nutrition: v.object({
            caloricBreakdown: v.object({
              percentCarbs: v.number(),
              percentFat: v.number(),
              percentProtein: v.number(),
            }),
            nutrients: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  percentOfDailyNeeds: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            properties: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  unit: v.string(),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            weightPerServing: v.object({
              amount: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          }),
          original: v.pipe(v.string(), v.minCodePoints(1)),
          originalName: v.pipe(v.string(), v.minCodePoints(1)),
          possibleUnits: v.array(v.string()),
          shoppingListUnits: v.array(v.string()),
          unit: v.string(),
          unitLong: v.string(),
          unitShort: v.string(),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdSubstitutes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1001] })) }))
    .output(
      v.pipe(
        v.object({
          ingredient: v.pipe(v.string(), v.minCodePoints(1)),
          message: v.pipe(v.string(), v.minCodePoints(1)),
          substitutes: v.array(v.string()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodJokesRandom: t.procedure
    .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        minCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        maxCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [800] }))),
        minCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        maxFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        addMenuItemInformation: v.optional(
          v.pipe(v.union([v.literal(false), v.literal(true)]), v.metadata({ examples: [true] })),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          menuItems: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                imageType: v.pipe(v.string(), v.minCodePoints(1)),
                restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
                servings: v.optional(
                  v.object({
                    number: v.number(),
                    size: v.number(),
                    unit: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          number: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          totalMenuItems: v.pipe(v.number(), v.integer()),
          type: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSuggest: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
        number: v.optional(
          v.pipe(v.pipe(v.number(), v.minValue(1), v.maxValue(25)), v.metadata({ examples: [10] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [424571] })) }))
    .output(
      v.pipe(
        v.object({
          badges: v.array(v.string()),
          breadcrumbs: v.array(v.string()),
          generatedText: v.optional(v.string()),
          id: v.pipe(v.number(), v.integer()),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          likes: v.number(),
          nutrition: v.object({
            caloricBreakdown: v.object({
              percentCarbs: v.number(),
              percentFat: v.number(),
              percentProtein: v.number(),
            }),
            nutrients: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  percentOfDailyNeeds: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
          price: v.optional(v.number()),
          restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
          servings: v.object({
            number: v.number(),
            size: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
          }),
          spoonacularScore: v.optional(v.number()),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabel: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [342313] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabelPng: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [342313] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1003464] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidgetPng: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [424571] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassify: t.procedure
    .input(
      v.object({
        locale: v.optional(
          v.pipe(v.picklist(['en_US', 'en_GB']), v.metadata({ examples: ['en_US'] })),
        ),
        plu_code: v.string(),
        title: v.pipe(v.string(), v.minCodePoints(1)),
        upc: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          breadcrumbs: v.array(v.string()),
          category: v.pipe(v.string(), v.minCodePoints(1)),
          cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          usdaCode: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassifyBatch: t.procedure
    .input(
      v.object({
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en_US'] }))),
        body: v.pipe(
          v.pipe(
            v.array(
              v.object({
                plu_code: v.string(),
                title: v.pipe(v.string(), v.minCodePoints(1)),
                upc: v.string(),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(''),
        ),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              breadcrumbs: v.array(v.string()),
              category: v.pipe(v.string(), v.minCodePoints(1)),
              cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              usdaCode: v.pipe(v.number(), v.integer()),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        minCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        maxCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [800] }))),
        minCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        maxFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        addProductInformation: v.optional(
          v.pipe(v.union([v.literal(false), v.literal(true)]), v.metadata({ examples: [true] })),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          number: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          products: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                imageType: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalProducts: v.pipe(v.number(), v.integer()),
          type: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSuggest: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
        number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          results: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpc: t.procedure
    .input(v.object({ upc: v.pipe(v.number(), v.metadata({ examples: [41631000564] })) }))
    .output(
      v.pipe(
        v.object({
          badges: v.array(v.string()),
          breadcrumbs: v.array(v.string()),
          generatedText: v.pipe(v.string(), v.minCodePoints(1)),
          id: v.pipe(v.number(), v.integer()),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          importantBadges: v.array(v.string()),
          ingredientCount: v.optional(v.pipe(v.number(), v.integer())),
          ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
          ingredients: v.pipe(
            v.array(
              v.object({
                description: v.optional(v.any()),
                name: v.string(),
                safety_level: v.optional(v.any()),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          likes: v.number(),
          nutrition: v.object({
            caloricBreakdown: v.object({
              percentCarbs: v.number(),
              percentFat: v.number(),
              percentProtein: v.number(),
            }),
            nutrients: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  percentOfDailyNeeds: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
          price: v.number(),
          servings: v.object({
            number: v.number(),
            size: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
          }),
          spoonacularScore: v.number(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpcComparable: t.procedure
    .input(v.object({ upc: v.pipe(v.number(), v.metadata({ examples: [33698816271] })) }))
    .output(
      v.pipe(
        v.object({
          comparableProducts: v.object({
            calories: v.array(v.object({})),
            likes: v.array(v.object({})),
            price: v.array(v.object({})),
            protein: v.pipe(
              v.array(
                v.object({
                  difference: v.number(),
                  id: v.pipe(v.number(), v.integer()),
                  image: v.pipe(v.string(), v.minCodePoints(1)),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            spoonacularScore: v.pipe(
              v.array(
                v.object({
                  difference: v.number(),
                  id: v.pipe(v.number(), v.integer()),
                  image: v.pipe(v.string(), v.minCodePoints(1)),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            sugar: v.array(v.object({})),
          }),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [22347] })) }))
    .output(
      v.pipe(
        v.object({
          aisle: v.pipe(v.string(), v.minCodePoints(1)),
          badges: v.array(v.string()),
          breadcrumbs: v.array(v.string()),
          generatedText: v.optional(v.any()),
          id: v.pipe(v.number(), v.integer()),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          importantBadges: v.array(v.string()),
          ingredientCount: v.pipe(v.number(), v.integer()),
          ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
          ingredients: v.pipe(
            v.array(
              v.object({
                description: v.optional(v.any()),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                safety_level: v.optional(v.any()),
              }),
            ),
            v.minLength(0),
          ),
          likes: v.number(),
          nutrition: v.object({
            caloricBreakdown: v.object({
              percentCarbs: v.number(),
              percentFat: v.number(),
              percentProtein: v.number(),
            }),
            nutrients: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  percentOfDailyNeeds: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
          price: v.number(),
          servings: v.object({
            number: v.number(),
            size: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
          }),
          spoonacularScore: v.number(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabel: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [22347] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabelPng: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [22347] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [7657] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidgetPng: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [7657] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodRestaurantsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['beach cafe'] })),
          lat: v.pipe(v.number(), v.metadata({ examples: [37.7786357] })),
          lng: v.pipe(v.number(), v.metadata({ examples: [-122.3918135] })),
          distance: v.pipe(v.number(), v.metadata({ examples: [2] })),
          budget: v.pipe(v.number(), v.metadata({ examples: [20] })),
          cuisine: v.pipe(v.string(), v.metadata({ examples: ['italian'] })),
          'min-rating': v.pipe(v.number(), v.metadata({ examples: [4.4] })),
          'is-open': v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          sort: v.pipe(v.string(), v.metadata({ examples: ['distance'] })),
          page: v.pipe(v.number(), v.metadata({ examples: [0] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          restaurants: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                address: v.partial(
                  v.object({
                    city: v.string(),
                    country: v.string(),
                    lat: v.number(),
                    latitude: v.number(),
                    lon: v.number(),
                    longitude: v.number(),
                    state: v.string(),
                    street_addr: v.string(),
                    street_addr_2: v.string(),
                    zipcode: v.string(),
                  }),
                ),
                aggregated_rating_count: v.pipe(v.number(), v.integer()),
                cuisines: v.array(v.string()),
                delivery_enabled: v.boolean(),
                description: v.string(),
                dollar_signs: v.pipe(v.number(), v.integer()),
                food_photos: v.array(v.string()),
                is_open: v.boolean(),
                local_hours: v.partial(
                  v.object({
                    delivery: v.partial(
                      v.object({
                        Friday: v.string(),
                        Monday: v.string(),
                        Saturday: v.string(),
                        Sunday: v.string(),
                        Thursday: v.string(),
                        Tuesday: v.string(),
                        Wednesday: v.string(),
                      }),
                    ),
                    dine_in: v.partial(
                      v.object({
                        Friday: v.string(),
                        Monday: v.string(),
                        Saturday: v.string(),
                        Sunday: v.string(),
                        Thursday: v.string(),
                        Tuesday: v.string(),
                        Wednesday: v.string(),
                      }),
                    ),
                    operational: v.partial(
                      v.object({
                        Friday: v.string(),
                        Monday: v.string(),
                        Saturday: v.string(),
                        Sunday: v.string(),
                        Thursday: v.string(),
                        Tuesday: v.string(),
                        Wednesday: v.string(),
                      }),
                    ),
                    pickup: v.partial(
                      v.object({
                        Friday: v.string(),
                        Monday: v.string(),
                        Saturday: v.string(),
                        Sunday: v.string(),
                        Thursday: v.string(),
                        Tuesday: v.string(),
                        Wednesday: v.string(),
                      }),
                    ),
                  }),
                ),
                logo_photos: v.array(v.string()),
                miles: v.number(),
                name: v.string(),
                offers_first_party_delivery: v.boolean(),
                offers_third_party_delivery: v.boolean(),
                phone_number: v.pipe(v.number(), v.integer()),
                pickup_enabled: v.boolean(),
                store_photos: v.array(v.partial(v.object({}))),
                type: v.string(),
                weighted_rating_value: v.number(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSearch: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['apple'] })),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          query: v.pipe(v.string(), v.minCodePoints(1)),
          searchResults: v.pipe(
            v.array(
              v.object({
                name: v.pipe(v.string(), v.minCodePoints(1)),
                results: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        content: v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
                        id: v.string(),
                        image: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                        link: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        relevance: v.number(),
                        type: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                totalResults: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalResults: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSiteSearch: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['past'] })) }))
    .output(
      v.pipe(
        v.object({
          Articles: v.pipe(
            v.array(
              v.object({
                dataPoints: v.optional(v.array(v.partial(v.object({})))),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          'Grocery Products': v.pipe(
            v.array(
              v.object({
                dataPoints: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        key: v.pipe(v.string(), v.minCodePoints(1)),
                        value: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          'Menu Items': v.pipe(
            v.array(
              v.object({
                dataPoints: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        key: v.pipe(v.string(), v.minCodePoints(1)),
                        value: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          Recipes: v.pipe(
            v.array(
              v.object({
                dataPoints: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        key: v.pipe(v.string(), v.minCodePoints(1)),
                        value: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodTriviaRandom: t.procedure
    .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodVideosSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
        cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
        diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
        includeIngredients: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] })),
        ),
        excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
        minLength: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxLength: v.optional(v.pipe(v.number(), v.metadata({ examples: [999] }))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          totalResults: v.pipe(v.number(), v.integer()),
          videos: v.pipe(
            v.array(
              v.object({
                length: v.pipe(v.number(), v.integer()),
                rating: v.number(),
                shortTitle: v.pipe(v.string(), v.minCodePoints(1)),
                thumbnail: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
                views: v.pipe(v.number(), v.integer()),
                youTubeId: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDescription: t.procedure
    .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })) }))
    .output(
      v.pipe(
        v.object({ wineDescription: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDishes: t.procedure
    .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['malbec'] })) }))
    .output(
      v.pipe(
        v.object({ pairings: v.array(v.string()), text: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWinePairing: t.procedure
    .input(
      v.object({
        food: v.pipe(v.string(), v.metadata({ examples: ['steak'] })),
        maxPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          pairedWines: v.array(v.string()),
          pairingText: v.pipe(v.string(), v.minCodePoints(1)),
          productMatches: v.pipe(
            v.array(
              v.object({
                averageRating: v.number(),
                description: v.optional(v.any()),
                id: v.pipe(v.number(), v.integer()),
                imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                price: v.pipe(v.string(), v.minCodePoints(1)),
                ratingCount: v.pipe(v.number(), v.integer()),
                score: v.number(),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineRecommendation: t.procedure
    .input(
      v.object({
        wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })),
        maxPrice: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        minRating: v.optional(v.pipe(v.number(), v.metadata({ examples: [0.7] }))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [3] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          recommendedWines: v.pipe(
            v.array(
              v.object({
                averageRating: v.number(),
                description: v.pipe(v.string(), v.minCodePoints(1)),
                id: v.pipe(v.number(), v.integer()),
                imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                link: v.pipe(v.string(), v.minCodePoints(1)),
                price: v.pipe(v.string(), v.minCodePoints(1)),
                ratingCount: v.pipe(v.number(), v.integer()),
                score: v.number(),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalFound: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
