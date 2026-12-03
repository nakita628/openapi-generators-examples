import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodConverse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({ jsonSchemaExamples: ['donut recipes'] }),
          contextId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['342938'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answerText: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          media: Schema.Array(Schema.Struct({})),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodConverseSuggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['tell'] }),
          number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          suggests: Schema.Struct({
            _: Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
          words: Schema.Array(Schema.Struct({})),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodCustomFoodsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFoods: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              imageUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              price: Schema.Number,
              servings: Schema.Number,
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          number: Schema.Number.check(Schema.isInt()),
          offset: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodDetect: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annotations: Schema.Array(
            Schema.Struct({
              annotation: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              tag: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.annotate({
            jsonSchemaExamples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            probability: Schema.Number,
          }),
          nutrition: Schema.Struct({
            calories: Schema.Struct({
              confidenceRange95Percent: Schema.Struct({ max: Schema.Number, min: Schema.Number }),
              standardDeviation: Schema.Number,
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              value: Schema.Number,
            }),
            carbs: Schema.Struct({
              confidenceRange95Percent: Schema.Struct({ max: Schema.Number, min: Schema.Number }),
              standardDeviation: Schema.Number,
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              value: Schema.Number,
            }),
            fat: Schema.Struct({
              confidenceRange95Percent: Schema.Struct({ max: Schema.Number, min: Schema.Number }),
              standardDeviation: Schema.Number,
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              value: Schema.Number,
            }),
            protein: Schema.Struct({
              confidenceRange95Percent: Schema.Struct({ max: Schema.Number, min: Schema.Number }),
              standardDeviation: Schema.Number,
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              value: Schema.Number,
            }),
            recipesUsed: Schema.Number.check(Schema.isInt()),
          }),
          recipes: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              imageType: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesClassify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.annotate({
            jsonSchemaExamples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          probability: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          metaInformation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          intolerances: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['egg'] })),
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            aisle: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            image: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            possibleUnits: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsGlycemicLoad: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
          ingredients: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredients: Schema.Array(
            Schema.Struct({
              glycemicIndex: Schema.Number,
              glycemicLoad: Schema.Number,
              id: Schema.Number.check(Schema.isInt()),
              original: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalGlycemicLoad: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredients: Schema.Array(Schema.String),
          servings: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            ingredientImage: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            meta: Schema.Array(Schema.String),
            original: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            originalName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            products: Schema.Array(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                title: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                upc: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          addChildren: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          minProteinPercent: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [10] }),
          ),
          maxProteinPercent: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [90] }),
          ),
          minFatPercent: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxFatPercent: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [90] })),
          minCarbsPercent: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxCarbsPercent: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [90] })),
          metaInformation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          intolerances: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['egg'] })),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['calories'] })),
          sortDirection: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          offset: Schema.Number.check(Schema.isInt()),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalResults: Schema.Number.check(Schema.isInt()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSubstitutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredientName: Schema.String.annotate({ jsonSchemaExamples: ['butter'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredient: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          substitutes: Schema.Array(Schema.String),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdAmount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [9266] }),
          nutrient: Schema.String.annotate({ jsonSchemaExamples: ['protein'] }),
          target: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
          unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['oz'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number,
          unit: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [9266] }),
          amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [150] })),
          unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['grams'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          amount: Schema.Number,
          categoryPath: Schema.Array(Schema.String),
          consistency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          estimatedCost: Schema.Struct({
            unit: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            value: Schema.Number,
          }),
          id: Schema.Number.check(Schema.isInt()),
          image: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          meta: Schema.Array(Schema.Struct({})),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          nameClean: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          nutrition: Schema.Struct({
            caloricBreakdown: Schema.Struct({
              percentCarbs: Schema.Number,
              percentFat: Schema.Number,
              percentProtein: Schema.Number,
            }),
            nutrients: Schema.Array(
              Schema.Struct({
                amount: Schema.Number,
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                percentOfDailyNeeds: Schema.Number,
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            properties: Schema.Array(
              Schema.Struct({
                amount: Schema.Number,
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                unit: Schema.String,
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            weightPerServing: Schema.Struct({
              amount: Schema.Number,
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }),
          original: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          originalName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          possibleUnits: Schema.Array(Schema.String),
          shoppingListUnits: Schema.Array(Schema.String),
          unit: Schema.String,
          unitLong: Schema.String,
          unitShort: Schema.String,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdSubstitutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1001] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredient: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          substitutes: Schema.Array(Schema.String),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodJokesRandom: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          minCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          maxCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [800] })),
          minCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          maxFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          addMenuItemInformation: Schema.optionalKey(
            Schema.Literals([false, true]).annotate({ jsonSchemaExamples: [true] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          menuItems: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              imageType: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              restaurantChain: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              servings: Schema.optionalKey(
                Schema.Struct({
                  number: Schema.Number,
                  size: Schema.Number,
                  unit: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                }),
              ),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          number: Schema.Number.check(Schema.isInt()),
          offset: Schema.Number.check(Schema.isInt()),
          totalMenuItems: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSuggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['chicke'] }),
          number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [424571] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badges: Schema.Array(Schema.String),
          breadcrumbs: Schema.Array(Schema.String),
          generatedText: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          imageType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          likes: Schema.Number,
          nutrition: Schema.Struct({
            caloricBreakdown: Schema.Struct({
              percentCarbs: Schema.Number,
              percentFat: Schema.Number,
              percentProtein: Schema.Number,
            }),
            nutrients: Schema.Array(
              Schema.Struct({
                amount: Schema.Number,
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                percentOfDailyNeeds: Schema.Number,
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
          price: Schema.optionalKey(Schema.Number),
          restaurantChain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          servings: Schema.Struct({
            number: Schema.Number,
            size: Schema.Number,
            unit: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
          spoonacularScore: Schema.optionalKey(Schema.Number),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [342313] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
          showOptionalNutrients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showZeroValues: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showIngredients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabelPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [342313] }),
          showOptionalNutrients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showZeroValues: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showIngredients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [1003464] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [424571] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.Literals(['en_US', 'en_GB']).annotate({ jsonSchemaExamples: ['en_US'] }),
          ),
          plu_code: Schema.String,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          upc: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          breadcrumbs: Schema.Array(Schema.String),
          category: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          cleanTitle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          image: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          usdaCode: Schema.Number.check(Schema.isInt()),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassifyBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          body: Schema.Array(
            Schema.Struct({
              plu_code: Schema.String,
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              upc: Schema.String,
            }),
          )
            .check(Schema.isMinLength(0), Schema.isUnique())
            .annotate({ description: '' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            breadcrumbs: Schema.Array(Schema.String),
            category: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            cleanTitle: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            image: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            usdaCode: Schema.Number.check(Schema.isInt()),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          minCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          maxCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [800] })),
          minCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          maxFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          addProductInformation: Schema.optionalKey(
            Schema.Literals([false, true]).annotate({ jsonSchemaExamples: [true] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          offset: Schema.Number.check(Schema.isInt()),
          products: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              imageType: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalProducts: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSuggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['chicke'] }),
          number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ upc: Schema.Number.annotate({ jsonSchemaExamples: [41631000564] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badges: Schema.Array(Schema.String),
          breadcrumbs: Schema.Array(Schema.String),
          generatedText: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()),
          imageType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          importantBadges: Schema.Array(Schema.String),
          ingredientCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ingredientList: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          ingredients: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(Schema.Unknown),
              name: Schema.String,
              safety_level: Schema.optionalKey(Schema.Unknown),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          likes: Schema.Number,
          nutrition: Schema.Struct({
            caloricBreakdown: Schema.Struct({
              percentCarbs: Schema.Number,
              percentFat: Schema.Number,
              percentProtein: Schema.Number,
            }),
            nutrients: Schema.Array(
              Schema.Struct({
                amount: Schema.Number,
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                percentOfDailyNeeds: Schema.Number,
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
          price: Schema.Number,
          servings: Schema.Struct({
            number: Schema.Number,
            size: Schema.Number,
            unit: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
          spoonacularScore: Schema.Number,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpcComparable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ upc: Schema.Number.annotate({ jsonSchemaExamples: [33698816271] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comparableProducts: Schema.Struct({
            calories: Schema.Array(Schema.Struct({})),
            likes: Schema.Array(Schema.Struct({})),
            price: Schema.Array(Schema.Struct({})),
            protein: Schema.Array(
              Schema.Struct({
                difference: Schema.Number,
                id: Schema.Number.check(Schema.isInt()),
                image: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                title: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            spoonacularScore: Schema.Array(
              Schema.Struct({
                difference: Schema.Number,
                id: Schema.Number.check(Schema.isInt()),
                image: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                title: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            sugar: Schema.Array(Schema.Struct({})),
          }),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [22347] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          badges: Schema.Array(Schema.String),
          breadcrumbs: Schema.Array(Schema.String),
          generatedText: Schema.optionalKey(Schema.Unknown),
          id: Schema.Number.check(Schema.isInt()),
          imageType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          importantBadges: Schema.Array(Schema.String),
          ingredientCount: Schema.Number.check(Schema.isInt()),
          ingredientList: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          ingredients: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(Schema.Unknown),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              safety_level: Schema.optionalKey(Schema.Unknown),
            }),
          ).check(Schema.isMinLength(0)),
          likes: Schema.Number,
          nutrition: Schema.Struct({
            caloricBreakdown: Schema.Struct({
              percentCarbs: Schema.Number,
              percentFat: Schema.Number,
              percentProtein: Schema.Number,
            }),
            nutrients: Schema.Array(
              Schema.Struct({
                amount: Schema.Number,
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                percentOfDailyNeeds: Schema.Number,
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
          price: Schema.Number,
          servings: Schema.Struct({
            number: Schema.Number,
            size: Schema.Number,
            unit: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
          spoonacularScore: Schema.Number,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [22347] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
          showOptionalNutrients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showZeroValues: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showIngredients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabelPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [22347] }),
          showOptionalNutrients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showZeroValues: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          showIngredients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [7657] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [7657] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodRestaurantsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beach cafe'] })),
          lat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [37.7786357] })),
          lng: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-122.3918135] })),
          distance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          budget: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          cuisine: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['italian'] })),
          'min-rating': Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4.4] })),
          'is-open': Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['distance'] })),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restaurants: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                address: Schema.optionalKey(
                  Schema.Struct({
                    city: Schema.optionalKey(Schema.String),
                    country: Schema.optionalKey(Schema.String),
                    lat: Schema.optionalKey(Schema.Number),
                    latitude: Schema.optionalKey(Schema.Number),
                    lon: Schema.optionalKey(Schema.Number),
                    longitude: Schema.optionalKey(Schema.Number),
                    state: Schema.optionalKey(Schema.String),
                    street_addr: Schema.optionalKey(Schema.String),
                    street_addr_2: Schema.optionalKey(Schema.String),
                    zipcode: Schema.optionalKey(Schema.String),
                  }),
                ),
                aggregated_rating_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                cuisines: Schema.optionalKey(Schema.Array(Schema.String)),
                delivery_enabled: Schema.optionalKey(Schema.Boolean),
                description: Schema.optionalKey(Schema.String),
                dollar_signs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                food_photos: Schema.optionalKey(Schema.Array(Schema.String)),
                is_open: Schema.optionalKey(Schema.Boolean),
                local_hours: Schema.optionalKey(
                  Schema.Struct({
                    delivery: Schema.optionalKey(
                      Schema.Struct({
                        Friday: Schema.optionalKey(Schema.String),
                        Monday: Schema.optionalKey(Schema.String),
                        Saturday: Schema.optionalKey(Schema.String),
                        Sunday: Schema.optionalKey(Schema.String),
                        Thursday: Schema.optionalKey(Schema.String),
                        Tuesday: Schema.optionalKey(Schema.String),
                        Wednesday: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    dine_in: Schema.optionalKey(
                      Schema.Struct({
                        Friday: Schema.optionalKey(Schema.String),
                        Monday: Schema.optionalKey(Schema.String),
                        Saturday: Schema.optionalKey(Schema.String),
                        Sunday: Schema.optionalKey(Schema.String),
                        Thursday: Schema.optionalKey(Schema.String),
                        Tuesday: Schema.optionalKey(Schema.String),
                        Wednesday: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    operational: Schema.optionalKey(
                      Schema.Struct({
                        Friday: Schema.optionalKey(Schema.String),
                        Monday: Schema.optionalKey(Schema.String),
                        Saturday: Schema.optionalKey(Schema.String),
                        Sunday: Schema.optionalKey(Schema.String),
                        Thursday: Schema.optionalKey(Schema.String),
                        Tuesday: Schema.optionalKey(Schema.String),
                        Wednesday: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    pickup: Schema.optionalKey(
                      Schema.Struct({
                        Friday: Schema.optionalKey(Schema.String),
                        Monday: Schema.optionalKey(Schema.String),
                        Saturday: Schema.optionalKey(Schema.String),
                        Sunday: Schema.optionalKey(Schema.String),
                        Thursday: Schema.optionalKey(Schema.String),
                        Tuesday: Schema.optionalKey(Schema.String),
                        Wednesday: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                logo_photos: Schema.optionalKey(Schema.Array(Schema.String)),
                miles: Schema.optionalKey(Schema.Number),
                name: Schema.optionalKey(Schema.String),
                offers_first_party_delivery: Schema.optionalKey(Schema.Boolean),
                offers_third_party_delivery: Schema.optionalKey(Schema.Boolean),
                phone_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pickup_enabled: Schema.optionalKey(Schema.Boolean),
                store_photos: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                type: Schema.optionalKey(Schema.String),
                weighted_rating_value: Schema.optionalKey(Schema.Number),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['apple'] }),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()),
          offset: Schema.Number.check(Schema.isInt()),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          searchResults: Schema.Array(
            Schema.Struct({
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              results: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    content: Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                    ),
                    id: Schema.String,
                    image: Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    ),
                    link: Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    relevance: Schema.Number,
                    type: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              totalResults: Schema.Number.check(Schema.isInt()),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalResults: Schema.Number.check(Schema.isInt()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSiteSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['past'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Articles: Schema.Array(
            Schema.Struct({
              dataPoints: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          'Grocery Products': Schema.Array(
            Schema.Struct({
              dataPoints: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    value: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          'Menu Items': Schema.Array(
            Schema.Struct({
              dataPoints: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    value: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          Recipes: Schema.Array(
            Schema.Struct({
              dataPoints: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    value: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodTriviaRandom: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodVideosSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['main course'] })),
          cuisine: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['italian'] })),
          diet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vegetarian'] })),
          includeIngredients: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tomato,cheese'] }),
          ),
          excludeIngredients: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eggs'] }),
          ),
          minLength: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxLength: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [999] })),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(900),
            ),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          totalResults: Schema.Number.check(Schema.isInt()),
          videos: Schema.Array(
            Schema.Struct({
              length: Schema.Number.check(Schema.isInt()),
              rating: Schema.Number,
              shortTitle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              thumbnail: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              views: Schema.Number.check(Schema.isInt()),
              youTubeId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ wine: Schema.String.annotate({ jsonSchemaExamples: ['merlot'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wineDescription: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDishes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ wine: Schema.String.annotate({ jsonSchemaExamples: ['malbec'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairings: Schema.Array(Schema.String),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWinePairing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          food: Schema.String.annotate({ jsonSchemaExamples: ['steak'] }),
          maxPrice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairedWines: Schema.Array(Schema.String),
          pairingText: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          productMatches: Schema.Array(
            Schema.Struct({
              averageRating: Schema.Number,
              description: Schema.optionalKey(Schema.Unknown),
              id: Schema.Number.check(Schema.isInt()),
              imageUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              price: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              ratingCount: Schema.Number.check(Schema.isInt()),
              score: Schema.Number,
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineRecommendation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wine: Schema.String.annotate({ jsonSchemaExamples: ['merlot'] }),
          maxPrice: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          minRating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.7] })),
          number: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recommendedWines: Schema.Array(
            Schema.Struct({
              averageRating: Schema.Number,
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              id: Schema.Number.check(Schema.isInt()),
              imageUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              link: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              price: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              ratingCount: Schema.Number.check(Schema.isInt()),
              score: Schema.Number,
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalFound: Schema.Number.check(Schema.isInt()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
