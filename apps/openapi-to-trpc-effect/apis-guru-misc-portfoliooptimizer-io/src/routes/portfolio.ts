import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const portfolioRouter = t.router({
  postPortfolioAnalysisAlpha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The risk free rate, assumed to be constant for any time t',
              }),
            ),
          }),
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeReturns: Schema.optionalKey(
              Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
                }),
            ),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioAlpha: Schema.Number.annotate({
                description:
                  "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisBeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The risk free rate, assumed to be constant for any time t',
              }),
            ),
          }),
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeReturns: Schema.optionalKey(
              Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
                }),
            ),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioBeta: Schema.Number.annotate({
                description:
                  'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisConditionalValueAtRisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
            description: 'The conditional value at risk level',
          }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioConditionalValueAtRisk: Schema.Number.annotate({
                description: 'The conditional value at risk of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              assetsGroupsReturnContributions: Schema.optionalKey(
                Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
                  }),
              ),
              assetsReturnContributions: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
                }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsRisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              assetsGroupsRiskContributions: Schema.optionalKey(
                Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
                  }),
              ),
              assetsRiskContributions: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
                }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisCorrelationSpectrum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioCorrelationSpectrum: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-1),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(2))
                .annotate({ description: 'The correlation spectrum of the portfolio' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDiversificationRatio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioDiversificationRatio: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({ description: 'The diversification ratio of the portfolio' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDrawdowns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioDrawdowns: Schema.Array(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
                }),
              portfolioWorstDrawdowns: Schema.Array(
                Schema.Struct({
                  drawdownBottom: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                  ),
                  drawdownDepth: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                  drawdownEnd: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                  ),
                  drawdownStart: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                  ),
                }),
              ).check(Schema.isMinLength(1)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisEffectiveNumberOfBets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          factorsExtractionMethod: Schema.Literals([
            'principalComponentAnalysis',
            'exactMinimumLinearTorsion',
            'approximateMinimumLinearTorsion',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('exactMinimumLinearTorsion')))
            .annotate({
              description:
                'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioEffectiveNumberOfBets: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({ description: 'The effective number of bets of the portfolio' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisFactorsExposures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            factors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  factorReturns: Schema.Array(Schema.Number)
                    .check(Schema.isMinLength(2))
                    .annotate({
                      description:
                        'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                    }),
                }),
              ).check(Schema.isMinLength(1)),
            ),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['factorReturns'].every((key) => key in input))),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioAlpha: Schema.Number.annotate({
                description:
                  'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
              }),
              portfolioBetas: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'The portfolio betas, which correspond to the portfolio factor exposures',
                }),
              portfolioRSquared: Schema.Number.annotate({
                description:
                  'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceEfficientFrontier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of portfolios to compute on the mean-variance efficient frontier',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
              portfolioReturn: Schema.Number.annotate({
                description: 'The arithmetic return of the portfolio',
              }),
              portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The volatility of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of portfolios to compute on the mean-variance minimum variance frontier',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
              portfolioReturn: Schema.Number.annotate({
                description: 'The arithmetic return of the portfolio',
              }),
              portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The volatility of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of assets',
            }),
            assetsReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioReturn: Schema.Number.annotate({
                description: 'The arithmetic return of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturnsAverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioAverageReturn: Schema.Number.annotate({
                description: 'The arithmetic average return of the portfolio',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            assetsReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioSharpeRatio: Schema.Number.annotate({
                description: 'The Sharpe ratio of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioBiasAdjusted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioBiasAdjustedSharpeRatio: Schema.Number.annotate({
                description: 'The bias-adjusted Sharpe ratio of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioConfidenceInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidenceIntervalType: Schema.Literals(['twoSided', 'lowerOneSided', 'upperOneSided'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('twoSided')))
            .annotate({ description: 'The type of confidence interval to build' }),
          confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
            .annotate({
              description:
                'The confidence level of the confidence interval to build, in percentage',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioSharpeRatioConfidenceInterval: Schema.Array(Schema.Number)
                .check(Schema.isBetweenLength(2, 2))
                .annotate({
                  description:
                    'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilistic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkSharpeRatio: Schema.Number.annotate({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.Struct({
            benchmarkValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(4))
              .annotate({
                description:
                  'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioProbabilisticSharpeRatio: Schema.Number.annotate({
                description: 'The probabilistic Sharpe ratio of the portfolio, in percentage',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkSharpeRatio: Schema.Number.annotate({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
            confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
              .annotate({
                description:
                  'The confidence level of the minimum track record length, in percentage',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.StructWithRest(
            Schema.Struct({
              benchmarkValues: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description:
                      'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
                  }),
              ),
              confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
                .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
                .annotate({
                  description:
                    'The confidence level of the minimum track record length, in percentage',
                }),
              portfolios: Schema.Array(
                Schema.Struct({
                  portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                    .check(Schema.isMinLength(4))
                    .annotate({
                      description: 'portfolioValues[t] is the value of the portfolio at the time t',
                    }),
                }),
              ).check(Schema.isMinLength(1)),
              riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
          ),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioSharpeRatioMinimumTrackRecordLength: Schema.Number.annotate({
                description:
                  'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisTrackingError: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benchmarkReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioTrackingError: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({ description: 'The tracking error of the portfolio' }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioUlcerIndex: Schema.Number.annotate({
                description: 'The Ulcer Index of the portfolio',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerPerformanceIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioUlcerPerformanceIndex: Schema.Number.annotate({
                description: 'The Ulcer Performance Index of the portfolio',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisValueAtRisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
            description: 'The value at risk level',
          }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValueAtRisk: Schema.Number.annotate({
                description: 'The value at risk of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisVolatility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The volatility of the portfolio',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionInvestable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsGroupsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
              }),
          ),
          assetsMinimumNotionalValues: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
            }),
          assetsMinimumPositions: Schema.Array(
            Schema.Number.check(Schema.isGreaterThan(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
            }),
          assetsPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsPrices[i] is the price of the asset i' }),
          assetsSizeLots: Schema.Array(
            Schema.Number.check(Schema.isGreaterThan(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
            }),
          assetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
              }),
          ),
          maximumAssetsGroupsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
              }),
          ),
          portfolioValue: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
            description: 'The monetary value of the portfolio',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsPositions: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsPositions[i] is the number of shares of the asset i in the portfolio',
            }),
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionMimicking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                }),
            }),
          ).check(Schema.isMinLength(2)),
          benchmarkReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
            }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The number of portfolios to construct' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualRiskContributions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          constraints: Schema.optionalKey(
            Schema.Struct({
              maximumAssetsWeights: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ).annotate({
                  description:
                    'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                }),
              ),
              minimumAssetsWeights: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ).annotate({
                  description:
                    'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualSharpeRatioContributions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualVolatilityWeighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualWeighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          clusteringMethod: Schema.Literals([
            'singleLinkage',
            'averageLinkage',
            'completeLinkage',
            'wardLinkage',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('singleLinkage')))
            .annotate({ description: 'The hierarchical clustering method to use' }),
          clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
            .annotate({
              description: 'The order to impose on the hierarchical clustering tree leaves',
            }),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acrossClusterAllocationMethod: Schema.Literals([
            'equalWeighting',
            'inverseVolatility',
            'inverseVariance',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
            .annotate({ description: 'The allocation method to use across clusters' }),
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          clusteringMethod: Schema.Literals([
            'singleLinkage',
            'averageLinkage',
            'completeLinkage',
            'wardLinkage',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('wardLinkage')))
            .annotate({ description: 'The hierarchical clustering method to use' }),
          clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
            .annotate({
              description: 'The order to impose on the hierarchical clustering tree leaves',
            }),
          clusters: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
            }),
          ),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          withinClusterAllocationMethod: Schema.Literals([
            'equalWeighting',
            'inverseVolatility',
            'inverseVariance',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
            .annotate({ description: 'The allocation method to use within clusters' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVarianceWeighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVariances: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVariances[i] is the variance of the asset i' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVolatilityWeighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMarketCapitalizationWeighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsMarketCapitalizations: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumDecorrelation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnDiversified: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description: 'The relative tolerance over the maximum return portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum return portfolio volatility, if applicable',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioDiversified: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientDiversified: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the mean-variance efficient portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the mean-variance efficient portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumCorrelation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
            }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumUlcerIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVariance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceDiversified: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the minimum variance portfolio return, if applicable',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the minimum variance portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBased: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMostDiversified: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingDriftWeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              ).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingFixedWeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              ).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingRandomWeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The number of portfolios to simulate' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              ).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
