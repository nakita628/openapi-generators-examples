import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const recipesRouter = t.router({
  postRecipesAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          includeNutrition: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          includeTaste: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          ingredients: Schema.optionalKey(Schema.Array(Schema.String)),
          instructions: Schema.optionalKey(Schema.String),
          servings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesAnalyzeInstructions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          equipment: Schema.Array(
            Schema.Struct({
              id: Schema.Number,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          ingredients: Schema.Array(
            Schema.Struct({
              id: Schema.Number,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          parsedInstructions: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              steps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    equipment: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number,
                          image: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                          localizedName: Schema.String.check(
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
                    ),
                    ingredients: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number,
                          image: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                          localizedName: Schema.String.check(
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
                    ),
                    number: Schema.Number,
                    step: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesAutocomplete: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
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
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesComplexSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['burger'] })),
          cuisine: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['italian'] })),
          excludeCuisine: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['greek'] }),
          ),
          diet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vegetarian'] })),
          intolerances: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['gluten'] }),
          ),
          equipment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pan'] })),
          includeIngredients: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tomato,cheese'] }),
          ),
          excludeIngredients: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eggs'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['main course'] })),
          instructionsRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          fillIngredients: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          addRecipeInformation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          addRecipeNutrition: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['coffeebean'] }),
          ),
          tags: Schema.optionalKey(Schema.String),
          recipeBoxId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2468] })),
          titleMatch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Crock Pot'] }),
          ),
          maxReadyTime: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          ignorePantry: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [false] }),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['calories'] })),
          sortDirection: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          minCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          maxCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [800] })),
          minFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          maxFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minAlcohol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxAlcohol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCaffeine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCaffeine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCopper: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCopper: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCalcium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCalcium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCholine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCholine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCholesterol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCholesterol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFluoride: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFluoride: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSaturatedFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSaturatedFat: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
          ),
          minVitaminA: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminA: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminC: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminC: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminD: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminD: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminE: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminE: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminK: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminK: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB1: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB1: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB5: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB5: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB6: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB6: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB12: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB12: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFiber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFiber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFolate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFolate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFolicAcid: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFolicAcid: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minIodine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxIodine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minIron: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxIron: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minMagnesium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxMagnesium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minManganese: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxManganese: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minPhosphorus: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxPhosphorus: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minPotassium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxPotassium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSelenium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSelenium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSodium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSodium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSugar: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSugar: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minZinc: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxZinc: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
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
          limitLicense: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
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
              calories: Schema.Number,
              carbs: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              fat: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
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
              protein: Schema.String.check(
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
          totalResults: Schema.Number.check(Schema.isInt()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredientName: Schema.String.annotate({ jsonSchemaExamples: ['flour'] }),
          sourceAmount: Schema.Number.annotate({ jsonSchemaExamples: [2.5] }),
          sourceUnit: Schema.String.annotate({ jsonSchemaExamples: ['cups'] }),
          targetUnit: Schema.String.annotate({ jsonSchemaExamples: ['grams'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sourceAmount: Schema.Number,
          sourceUnit: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          targetAmount: Schema.Number,
          targetUnit: Schema.String.check(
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
  postRecipesCuisine: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidence: Schema.Number,
          cuisine: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          cuisines: Schema.Array(Schema.String),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesExtract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            jsonSchemaExamples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'],
          }),
          forceExtraction: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          analyze: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          includeNutrition: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeTaste: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregateLikes: Schema.Number.check(Schema.isInt()),
          analyzedInstructions: Schema.Array(Schema.Struct({})),
          cheap: Schema.Boolean,
          creditsText: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          cuisines: Schema.Array(Schema.String),
          dairyFree: Schema.Boolean,
          diets: Schema.Array(Schema.String),
          dishTypes: Schema.Array(Schema.String),
          extendedIngredients: Schema.Array(
            Schema.Struct({
              aisle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              amount: Schema.Number,
              consitency: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              id: Schema.Number.check(Schema.isInt()),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              measures: Schema.optionalKey(
                Schema.Struct({
                  metric: Schema.Struct({
                    amount: Schema.Number,
                    unitLong: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    unitShort: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                  }),
                  us: Schema.Struct({
                    amount: Schema.Number,
                    unitLong: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    unitShort: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                  }),
                }),
              ),
              meta: Schema.optionalKey(Schema.Array(Schema.String)),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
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
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          gaps: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          glutenFree: Schema.Boolean,
          healthScore: Schema.Number,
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
          instructions: Schema.String,
          ketogenic: Schema.Boolean,
          license: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          lowFodmap: Schema.Boolean,
          occasions: Schema.Array(Schema.String),
          pricePerServing: Schema.Number,
          readyInMinutes: Schema.Number.check(Schema.isInt()),
          servings: Schema.Number,
          sourceName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sourceUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          spoonacularScore: Schema.Number,
          spoonacularSourceUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          summary: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sustainable: Schema.Boolean,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          vegan: Schema.Boolean,
          vegetarian: Schema.Boolean,
          veryHealthy: Schema.Boolean,
          veryPopular: Schema.Boolean,
          weightWatcherSmartPoints: Schema.Number,
          whole30: Schema.Boolean,
          winePairing: Schema.Struct({
            pairedWines: Schema.Array(Schema.String),
            pairingText: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            productMatches: Schema.Array(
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
          }),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByIngredients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredients: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['carrots,tomatoes'] }),
          ),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          limitLicense: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
          ranking: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          ignorePantry: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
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
            likes: Schema.Number.check(Schema.isInt()),
            missedIngredientCount: Schema.Number.check(Schema.isInt()),
            missedIngredients: Schema.Array(
              Schema.Struct({
                aisle: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                amount: Schema.Number,
                id: Schema.Number.check(Schema.isInt()),
                image: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                meta: Schema.optionalKey(Schema.Array(Schema.String)),
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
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
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
                unitLong: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
                unitShort: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            title: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            unusedIngredients: Schema.Array(Schema.Struct({})).check(Schema.isMinLength(0)),
            usedIngredientCount: Schema.Number,
            usedIngredients: Schema.Array(
              Schema.Struct({
                aisle: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                amount: Schema.Number,
                id: Schema.Number.check(Schema.isInt()),
                image: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                meta: Schema.optionalKey(Schema.Array(Schema.String)),
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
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
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
                unitLong: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
                unitShort: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByNutrients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxCarbs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          maxProtein: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          maxCalories: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [800] })),
          minFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          maxFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minAlcohol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxAlcohol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCaffeine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCaffeine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCopper: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCopper: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCalcium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCalcium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCholine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCholine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minCholesterol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxCholesterol: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFluoride: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFluoride: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSaturatedFat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSaturatedFat: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
          ),
          minVitaminA: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminA: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminC: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminC: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminD: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminD: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminE: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminE: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminK: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminK: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB1: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB1: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB5: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB5: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB6: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB6: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minVitaminB12: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxVitaminB12: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFiber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFiber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFolate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFolate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minFolicAcid: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxFolicAcid: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minIodine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxIodine: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minIron: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxIron: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minMagnesium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxMagnesium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minManganese: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxManganese: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minPhosphorus: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxPhosphorus: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minPotassium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxPotassium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSelenium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSelenium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSodium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSodium: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minSugar: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxSugar: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          minZinc: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          maxZinc: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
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
          random: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          limitLicense: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            calories: Schema.Number,
            carbs: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            fat: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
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
            protein: Schema.String.check(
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
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesGuessNutrition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.annotate({ jsonSchemaExamples: ['Spaghetti Aglio et Olio'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesInformationBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.annotate({ jsonSchemaExamples: ['715538,716429'] }),
          includeNutrition: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            aggregateLikes: Schema.Number.check(Schema.isInt()),
            analyzedInstructions: Schema.Array(Schema.String),
            cheap: Schema.Boolean,
            creditsText: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            cuisines: Schema.Array(Schema.String),
            dairyFree: Schema.Boolean,
            diets: Schema.Array(Schema.String),
            dishTypes: Schema.Array(Schema.String),
            extendedIngredients: Schema.Array(
              Schema.Struct({
                aisle: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                amount: Schema.Number,
                consitency: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                id: Schema.Number.check(Schema.isInt()),
                image: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                measures: Schema.optionalKey(
                  Schema.Struct({
                    metric: Schema.Struct({
                      amount: Schema.Number,
                      unitLong: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                      unitShort: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                    }),
                    us: Schema.Struct({
                      amount: Schema.Number,
                      unitLong: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                      unitShort: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                    }),
                  }),
                ),
                meta: Schema.optionalKey(Schema.Array(Schema.String)),
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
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
                unit: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
            gaps: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            glutenFree: Schema.Boolean,
            healthScore: Schema.Number,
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
            instructions: Schema.String,
            ketogenic: Schema.Boolean,
            license: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            lowFodmap: Schema.Boolean,
            occasions: Schema.Array(Schema.String),
            pricePerServing: Schema.Number,
            readyInMinutes: Schema.Number.check(Schema.isInt()),
            servings: Schema.Number,
            sourceName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            sourceUrl: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            spoonacularScore: Schema.Number,
            spoonacularSourceUrl: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            summary: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            sustainable: Schema.Boolean,
            title: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            vegan: Schema.Boolean,
            vegetarian: Schema.Boolean,
            veryHealthy: Schema.Boolean,
            veryPopular: Schema.Boolean,
            weightWatcherSmartPoints: Schema.Number,
            whole30: Schema.Boolean,
            winePairing: Schema.Struct({
              pairedWines: Schema.Array(Schema.String),
              pairingText: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              productMatches: Schema.Array(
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
            }),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesParseIngredients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            aisle: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            amount: Schema.Number,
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
            meta: Schema.Array(Schema.String),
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
              flavonoids: Schema.Array(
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
            unit: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            unitLong: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            unitShort: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQueriesAnalyze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ jsonSchemaExamples: ['salmon with fusilli and no nuts'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cuisines: Schema.Array(Schema.String),
          dishes: Schema.Array(
            Schema.Struct({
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
          ingredients: Schema.Array(
            Schema.Struct({
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              include: Schema.Boolean,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          modifiers: Schema.Array(Schema.String),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQuickAnswer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ jsonSchemaExamples: ['How much vitamin c is in 2 apples?'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          image: Schema.String.check(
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
  getRecipesRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limitLicense: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
          tags: Schema.optionalKey(Schema.String),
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
          recipes: Schema.Array(
            Schema.Struct({
              aggregateLikes: Schema.Number,
              analyzedInstructions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              cheap: Schema.Boolean,
              creditsText: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              cuisines: Schema.optionalKey(Schema.Array(Schema.String)),
              dairyFree: Schema.Boolean,
              diets: Schema.optionalKey(Schema.Array(Schema.String)),
              dishTypes: Schema.optionalKey(Schema.Array(Schema.String)),
              extendedIngredients: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    aisle: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    amount: Schema.Number,
                    consitency: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    id: Schema.Number.check(Schema.isInt()),
                    image: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    measures: Schema.optionalKey(
                      Schema.Struct({
                        metric: Schema.Struct({
                          amount: Schema.Number,
                          unitLong: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                          ),
                          unitShort: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                          ),
                        }),
                        us: Schema.Struct({
                          amount: Schema.Number,
                          unitLong: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                          ),
                          unitShort: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                          ),
                        }),
                      }),
                    ),
                    meta: Schema.optionalKey(Schema.Array(Schema.String)),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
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
                    unit: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              gaps: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              glutenFree: Schema.Boolean,
              healthScore: Schema.Number,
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
              instructions: Schema.String,
              ketogenic: Schema.Boolean,
              license: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              lowFodmap: Schema.Boolean,
              occasions: Schema.optionalKey(Schema.Array(Schema.String)),
              pricePerServing: Schema.Number,
              readyInMinutes: Schema.Number.check(Schema.isInt()),
              servings: Schema.Number,
              sourceName: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              sourceUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              spoonacularScore: Schema.Number,
              spoonacularSourceUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              summary: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              sustainable: Schema.Boolean,
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              vegan: Schema.Boolean,
              vegetarian: Schema.Boolean,
              veryHealthy: Schema.Boolean,
              veryPopular: Schema.Boolean,
              weightWatcherSmartPoints: Schema.Number,
              whole30: Schema.Boolean,
              winePairing: Schema.optionalKey(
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
  postRecipesVisualizeEquipment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRecipesVisualizeIngredients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeNutrition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizePriceEstimator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeRecipe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeTaste: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Literals(['en', 'de']).annotate({ jsonSchemaExamples: ['en'] }),
          ),
          normalize: Schema.optionalKey(Schema.Boolean),
          rgb: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['75,192,192'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdAnalyzedInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [324694] }),
          stepBreakdown: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          equipment: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          ingredients: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          parsedInstructions: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              steps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    equipment: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          image: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                          localizedName: Schema.String.check(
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
                    ),
                    ingredients: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          image: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                          localizedName: Schema.String.check(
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
                    ),
                    number: Schema.Number,
                    step: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [4632] }),
          mask: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ellipseMask'] })),
          backgroundImage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['background1'] }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ffffff'] }),
          ),
          fontColor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['333333'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [44860] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1003464] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          equipment: Schema.Array(
            Schema.Struct({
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
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [44860] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [716429] }),
          includeNutrition: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregateLikes: Schema.Number.check(Schema.isInt()),
          analyzedInstructions: Schema.Array(Schema.Struct({})),
          cheap: Schema.Boolean,
          creditsText: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          cuisines: Schema.Array(Schema.String),
          dairyFree: Schema.Boolean,
          diets: Schema.Array(Schema.String),
          dishTypes: Schema.Array(Schema.String),
          extendedIngredients: Schema.Array(
            Schema.Struct({
              aisle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              amount: Schema.Number,
              consitency: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              id: Schema.Number.check(Schema.isInt()),
              image: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              measures: Schema.optionalKey(
                Schema.Struct({
                  metric: Schema.Struct({
                    amount: Schema.Number,
                    unitLong: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    unitShort: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                  }),
                  us: Schema.Struct({
                    amount: Schema.Number,
                    unitLong: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    unitShort: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                  }),
                }),
              ),
              meta: Schema.optionalKey(Schema.Array(Schema.String)),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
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
              unit: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          gaps: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          glutenFree: Schema.Boolean,
          healthScore: Schema.Number,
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
          instructions: Schema.String,
          ketogenic: Schema.Boolean,
          license: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          lowFodmap: Schema.Boolean,
          occasions: Schema.Array(Schema.String),
          pricePerServing: Schema.Number,
          readyInMinutes: Schema.Number.check(Schema.isInt()),
          servings: Schema.Number,
          sourceName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sourceUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          spoonacularScore: Schema.Number,
          spoonacularSourceUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          summary: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          sustainable: Schema.Boolean,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          vegan: Schema.Boolean,
          vegetarian: Schema.Boolean,
          veryHealthy: Schema.Boolean,
          veryPopular: Schema.Boolean,
          weightWatcherSmartPoints: Schema.Number,
          whole30: Schema.Boolean,
          winePairing: Schema.Struct({
            pairedWines: Schema.Array(Schema.String),
            pairingText: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            productMatches: Schema.Array(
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
          }),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
          measure: Schema.optionalKey(
            Schema.Literals(['us', 'metric']).annotate({ jsonSchemaExamples: ['metric'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1003464] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredients: Schema.Array(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Struct({
                  metric: Schema.Struct({
                    unit: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    value: Schema.Number,
                  }),
                  us: Schema.Struct({
                    unit: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    value: Schema.Number,
                  }),
                }),
              ),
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
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }),
          measure: Schema.optionalKey(
            Schema.Literals(['us', 'metric']).annotate({ jsonSchemaExamples: ['metric'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [641166] }),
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
  getRecipesIdNutritionLabelPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [641166] }),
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
  getRecipesIdNutritionWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1003464] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bad: Schema.Array(
            Schema.Struct({
              amount: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              indented: Schema.Boolean,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              percentOfDailyNeeds: Schema.Number,
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          calories: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          carbs: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          fat: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          good: Schema.Array(
            Schema.Struct({
              amount: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              indented: Schema.Boolean,
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              percentOfDailyNeeds: Schema.Number,
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          protein: Schema.String.check(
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
  getRecipesIdNutritionWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }),
          defaultCss: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1003464] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ingredients: Schema.Array(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Struct({
                  metric: Schema.Struct({
                    unit: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    value: Schema.Number,
                  }),
                  us: Schema.Struct({
                    unit: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 0, {
                        expected: 'a string of at least 0 characters',
                      }),
                    ),
                    value: Schema.Number,
                  }),
                }),
              ),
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
              price: Schema.Number,
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          totalCost: Schema.Number,
          totalCostPerServing: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [1082038] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [715538] }),
          number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          limitLicense: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            imageType: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            readyInMinutes: Schema.Number.check(Schema.isInt()),
            servings: Schema.Number,
            sourceUrl: Schema.String.check(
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
        )
          .check(Schema.isMinLength(0), Schema.isUnique())
          .annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.annotate({ jsonSchemaExamples: [4632] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          summary: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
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
  getRecipesIdTasteWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [69095] }),
          normalize: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [true] }),
          rgb: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['75,192,192'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [69095] }),
          normalize: Schema.Literals([false, true])
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bitterness: Schema.Number,
          fattiness: Schema.Number,
          saltiness: Schema.Number,
          savoriness: Schema.Number,
          sourness: Schema.Number,
          spiciness: Schema.Number,
          sweetness: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.annotate({ jsonSchemaExamples: [69095] }),
          normalize: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          rgb: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['75,192,192'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
