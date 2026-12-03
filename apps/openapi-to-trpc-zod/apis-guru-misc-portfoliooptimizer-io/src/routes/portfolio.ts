import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const portfolioRouter = t.router({
  postPortfolioAnalysisAlpha: t.procedure
    .input(
      z.xor([
        z.object({
          benchmarkReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z
            .number()
            .meta({ description: 'The risk free rate, assumed to be constant for any time t' })
            .exactOptional(),
        }),
        z.object({
          benchmarkReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            )
            .min(1),
          riskFreeReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioAlpha: z
                .number()
                .meta({
                  description:
                    "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisBeta: t.procedure
    .input(
      z.xor([
        z.object({
          benchmarkReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z
            .number()
            .meta({ description: 'The risk free rate, assumed to be constant for any time t' })
            .exactOptional(),
        }),
        z.object({
          benchmarkReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            )
            .min(1),
          riskFreeReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioBeta: z
                .number()
                .meta({
                  description:
                    'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisConditionalValueAtRisk: t.procedure
    .input(
      z.object({
        alpha: z
          .number()
          .positive()
          .lt(1)
          .meta({ description: 'The conditional value at risk level' }),
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(2)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioConditionalValueAtRisk: z
                .number()
                .meta({ description: 'The conditional value at risk of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsReturn: t.procedure
    .input(
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(1)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            assetsGroupsReturnContributions: z
              .array(z.number())
              .min(1)
              .meta({
                description:
                  'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
              })
              .exactOptional(),
            assetsReturnContributions: z
              .array(z.number())
              .min(1)
              .meta({
                description:
                  'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsRisk: t.procedure
    .input(
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
              }),
          )
          .min(1)
          .exactOptional(),
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(1)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            assetsGroupsRiskContributions: z
              .array(z.number())
              .min(1)
              .meta({
                description:
                  'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
              })
              .exactOptional(),
            assetsRiskContributions: z
              .array(z.number())
              .min(1)
              .meta({
                description:
                  'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisCorrelationSpectrum: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          portfolios: z
            .array(
              z.object({
                assetsWeights: z
                  .array(z.number().min(0).max(1))
                  .min(1)
                  .meta({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetPrices: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            )
            .min(1),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioCorrelationSpectrum: z
              .array(z.number().min(-1).max(1))
              .min(2)
              .meta({ description: 'The correlation spectrum of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDiversificationRatio: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          portfolios: z
            .array(
              z.object({
                assetsWeights: z
                  .array(z.number().min(0).max(1))
                  .min(1)
                  .meta({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetPrices: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            )
            .min(1),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioDiversificationRatio: z
              .number()
              .min(0)
              .meta({ description: 'The diversification ratio of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDrawdowns: t.procedure
    .input(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioDrawdowns: z
              .array(z.number().min(0))
              .min(1)
              .meta({
                description:
                  'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
              }),
            portfolioWorstDrawdowns: z
              .array(
                z.object({
                  drawdownBottom: z.int().min(0),
                  drawdownDepth: z.number().min(0),
                  drawdownEnd: z.int().min(0),
                  drawdownStart: z.int().min(0),
                }),
              )
              .min(1),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisEffectiveNumberOfBets: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        factorsExtractionMethod: z
          .enum([
            'principalComponentAnalysis',
            'exactMinimumLinearTorsion',
            'approximateMinimumLinearTorsion',
          ])
          .default('exactMinimumLinearTorsion')
          .meta({
            description:
              'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
          })
          .exactOptional(),
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioEffectiveNumberOfBets: z
              .number()
              .min(0)
              .meta({ description: 'The effective number of bets of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisFactorsExposures: t.procedure
    .input(
      z
        .looseObject({
          factors: z
            .array(
              z.object({
                factorReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                  }),
              }),
            )
            .min(1)
            .exactOptional(),
          portfolios: z
            .array(
              z.object({
                portfolioReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                  }),
              }),
            )
            .min(1),
        })
        .refine((val) => ['factorReturns'].every((key) => key in val)),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioAlpha: z
                .number()
                .meta({
                  description:
                    'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
                }),
              portfolioBetas: z
                .array(z.number())
                .min(1)
                .meta({
                  description:
                    'The portfolio betas, which correspond to the portfolio factor exposures',
                }),
              portfolioRSquared: z
                .number()
                .meta({
                  description:
                    'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceEfficientFrontier: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        portfolios: z
          .int()
          .min(2)
          .default(25)
          .meta({
            description:
              'The number of portfolios to compute on the mean-variance efficient frontier',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(2)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
              portfolioReturn: z
                .number()
                .meta({ description: 'The arithmetic return of the portfolio' }),
              portfolioVolatility: z
                .number()
                .min(0)
                .meta({ description: 'The volatility of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        portfolios: z
          .int()
          .min(2)
          .default(25)
          .meta({
            description:
              'The number of portfolios to compute on the mean-variance minimum variance frontier',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(2)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
              portfolioReturn: z
                .number()
                .meta({ description: 'The arithmetic return of the portfolio' }),
              portfolioVolatility: z
                .number()
                .min(0)
                .meta({ description: 'The volatility of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturn: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(1).meta({ description: 'The number of assets' }),
          assetsReturns: z
            .array(z.number())
            .min(1)
            .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          portfolios: z
            .array(
              z.object({
                assetsWeights: z
                  .array(z.number().min(0).max(1))
                  .min(1)
                  .meta({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioReturn: z
                .number()
                .meta({ description: 'The arithmetic return of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturnsAverage: t.procedure
    .input(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioAverageReturn: z
              .number()
              .meta({ description: 'The arithmetic average return of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatio: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: z
            .array(z.number())
            .min(2)
            .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          portfolios: z
            .array(
              z.object({
                assetsWeights: z
                  .array(z.number().min(0).max(1))
                  .min(2)
                  .meta({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        }),
        z.object({
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioSharpeRatio: z
                .number()
                .meta({ description: 'The Sharpe ratio of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioBiasAdjusted: t.procedure
    .input(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(4)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioBiasAdjustedSharpeRatio: z
                .number()
                .meta({ description: 'The bias-adjusted Sharpe ratio of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioConfidenceInterval: t.procedure
    .input(
      z.object({
        confidenceIntervalType: z
          .enum(['twoSided', 'lowerOneSided', 'upperOneSided'])
          .default('twoSided')
          .meta({ description: 'The type of confidence interval to build' })
          .exactOptional(),
        confidenceLevel: z
          .number()
          .positive()
          .lt(1)
          .default(0.95)
          .meta({
            description: 'The confidence level of the confidence interval to build, in percentage',
          })
          .exactOptional(),
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(4)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioSharpeRatioConfidenceInterval: z
                .array(z.number())
                .length(2)
                .meta({
                  description:
                    'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilistic: t.procedure
    .input(
      z.xor([
        z.object({
          benchmarkSharpeRatio: z
            .number()
            .meta({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(4)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        }),
        z.object({
          benchmarkValues: z
            .array(z.number().positive())
            .min(4)
            .meta({
              description:
                'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            }),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(4)
                  .meta({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioProbabilisticSharpeRatio: z
                .number()
                .meta({
                  description: 'The probabilistic Sharpe ratio of the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength: t.procedure
    .input(
      z.xor([
        z.object({
          benchmarkSharpeRatio: z
            .number()
            .meta({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
          confidenceLevel: z
            .number()
            .positive()
            .lt(1)
            .default(0.95)
            .meta({
              description: 'The confidence level of the minimum track record length, in percentage',
            })
            .exactOptional(),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(4)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        }),
        z
          .looseObject({
            benchmarkValues: z
              .array(z.number().positive())
              .min(4)
              .meta({
                description:
                  'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
              })
              .exactOptional(),
            confidenceLevel: z
              .number()
              .positive()
              .lt(1)
              .default(0.95)
              .meta({
                description:
                  'The confidence level of the minimum track record length, in percentage',
              })
              .exactOptional(),
            portfolios: z
              .array(
                z.object({
                  portfolioValues: z
                    .array(z.number().positive())
                    .min(4)
                    .meta({
                      description: 'portfolioValues[t] is the value of the portfolio at the time t',
                    }),
                }),
              )
              .min(1),
            riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
          })
          .refine((val) => ['benchmarkSharpeRatio'].every((key) => key in val)),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioSharpeRatioMinimumTrackRecordLength: z
                .number()
                .meta({
                  description:
                    'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisTrackingError: t.procedure
    .input(
      z.object({
        benchmarkReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
        portfolios: z
          .array(
            z.object({
              portfolioReturns: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioTrackingError: z
                .number()
                .min(0)
                .meta({ description: 'The tracking error of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerIndex: t.procedure
    .input(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(2)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioUlcerIndex: z
              .number()
              .meta({ description: 'The Ulcer Index of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerPerformanceIndex: t.procedure
    .input(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(2)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioUlcerPerformanceIndex: z
              .number()
              .meta({ description: 'The Ulcer Performance Index of the portfolio' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisValueAtRisk: t.procedure
    .input(
      z.object({
        alpha: z.number().positive().lt(1).meta({ description: 'The value at risk level' }),
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(2)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioValueAtRisk: z
                .number()
                .meta({ description: 'The value at risk of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisVolatility: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          portfolios: z
            .array(
              z.object({
                assetsWeights: z
                  .array(z.number().min(0).max(1))
                  .min(2)
                  .meta({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(2)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              portfolioVolatility: z
                .number()
                .min(0)
                .meta({ description: 'The volatility of the portfolio' }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionInvestable: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsWeights: z
          .array(z.number().min(0).max(1))
          .min(1)
          .meta({
            description:
              'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          })
          .exactOptional(),
        assetsMinimumNotionalValues: z
          .array(z.number().min(0).default(0))
          .min(2)
          .meta({
            description:
              'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
          })
          .exactOptional(),
        assetsMinimumPositions: z
          .array(z.number().positive().default(1))
          .min(2)
          .meta({
            description:
              'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
          })
          .exactOptional(),
        assetsPrices: z
          .array(z.number().positive())
          .min(2)
          .meta({ description: 'assetsPrices[i] is the price of the asset i' }),
        assetsSizeLots: z
          .array(z.number().positive().default(1))
          .min(2)
          .meta({
            description:
              'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
          })
          .exactOptional(),
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number().min(0).max(1))
          .min(1)
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          })
          .exactOptional(),
        portfolioValue: z
          .number()
          .positive()
          .meta({ description: 'The monetary value of the portfolio' }),
      }),
    )
    .output(
      z.object({
        assetsPositions: z
          .array(z.number().min(0))
          .min(2)
          .meta({
            description:
              'assetsPositions[i] is the number of shares of the asset i in the portfolio',
          }),
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionMimicking: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                }),
            }),
          )
          .min(2),
        benchmarkReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
          }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionRandom: t.procedure
    .input(
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        constraints: z
          .object({
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        portfolios: z
          .int()
          .min(1)
          .default(25)
          .meta({ description: 'The number of portfolios to construct' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(1)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualRiskContributions: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        constraints: z
          .object({
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualSharpeRatioContributions: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(2)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualVolatilityWeighted: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsVolatilities: z
          .array(z.number().min(0))
          .min(2)
          .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualWeighted: t.procedure
    .input(z.object({ assets: z.int().min(2).meta({ description: 'The number of assets' }) }))
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParity: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        clusteringMethod: z
          .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
          .default('singleLinkage')
          .meta({ description: 'The hierarchical clustering method to use' })
          .exactOptional(),
        clusteringOrdering: z
          .enum(['r-hclust', 'optimal'])
          .default('r-hclust')
          .meta({ description: 'The order to impose on the hierarchical clustering tree leaves' })
          .exactOptional(),
        constraints: z
          .object({
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBased: t.procedure
    .input(
      z.object({
        acrossClusterAllocationMethod: z
          .enum(['equalWeighting', 'inverseVolatility', 'inverseVariance'])
          .default('equalWeighting')
          .meta({ description: 'The allocation method to use across clusters' })
          .exactOptional(),
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        clusteringMethod: z
          .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
          .default('wardLinkage')
          .meta({ description: 'The hierarchical clustering method to use' })
          .exactOptional(),
        clusteringOrdering: z
          .enum(['r-hclust', 'optimal'])
          .default('r-hclust')
          .meta({ description: 'The order to impose on the hierarchical clustering tree leaves' })
          .exactOptional(),
        clusters: z
          .int()
          .min(1)
          .meta({
            description:
              'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
          })
          .exactOptional(),
        constraints: z
          .object({
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        withinClusterAllocationMethod: z
          .enum(['equalWeighting', 'inverseVolatility', 'inverseVariance'])
          .default('equalWeighting')
          .meta({ description: 'The allocation method to use within clusters' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVarianceWeighted: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsVariances: z
          .array(z.number().min(0))
          .min(2)
          .meta({ description: 'assetsVariances[i] is the variance of the asset i' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVolatilityWeighted: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsVolatilities: z
          .array(z.number().min(0))
          .min(2)
          .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMarketCapitalizationWeighted: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsMarketCapitalizations: z
          .array(z.number().min(0))
          .min(2)
          .meta({
            description:
              'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
          }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumDecorrelation: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
          .exactOptional(),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturn: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          })
          .exactOptional(),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnDiversified: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          })
          .exactOptional(),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            deltaReturn: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description: 'The relative tolerance over the maximum return portfolio return',
              })
              .exactOptional(),
            deltaVolatility: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description:
                  'The relative tolerance over the maximum return portfolio volatility, if applicable',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBased: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          })
          .exactOptional(),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        subsetPortfolios: z
          .int()
          .min(1)
          .default(128)
          .meta({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          })
          .exactOptional(),
        subsetPortfoliosAggregationMethod: z
          .enum(['average', 'median'])
          .default('average')
          .meta({ description: 'The method to aggregate the subset portfolios' })
          .exactOptional(),
        subsetPortfoliosEnumerationMethod: z
          .enum(['complete', 'randomSampling'])
          .default('randomSampling')
          .meta({ description: 'The method to enumerate the subset portfolios' })
          .exactOptional(),
        subsetSize: z
          .int()
          .min(2)
          .meta({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatio: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioDiversified: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            deltaReturn: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio return',
              })
              .exactOptional(),
            deltaVolatility: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        subsetPortfolios: z
          .int()
          .min(1)
          .default(128)
          .meta({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          })
          .exactOptional(),
        subsetPortfoliosAggregationMethod: z
          .enum(['average', 'median'])
          .default('average')
          .meta({ description: 'The method to aggregate the subset portfolios' })
          .exactOptional(),
        subsetPortfoliosEnumerationMethod: z
          .enum(['complete', 'randomSampling'])
          .default('randomSampling')
          .meta({ description: 'The method to enumerate the subset portfolios' })
          .exactOptional(),
        subsetSize: z
          .int()
          .min(2)
          .meta({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndex: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficient: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z.object({
          assetsGroups: z
            .array(
              z
                .array(z.int().min(1))
                .min(2)
                .refine((val) => new Set(val).size === val.length)
                .meta({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            )
            .min(1)
            .exactOptional(),
          assetsGroupsMatrix: z
            .array(z.array(z.number()).min(2))
            .min(1)
            .meta({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            })
            .exactOptional(),
          maximumAssetsGroupsWeights: z
            .array(z.number())
            .meta({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            })
            .exactOptional(),
          maximumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          maximumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            })
            .exactOptional(),
          minimumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          minimumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            })
            .exactOptional(),
          portfolioReturn: z
            .number()
            .meta({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            })
            .exactOptional(),
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            })
            .exactOptional(),
          riskTolerance: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientDiversified: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z.object({
          assetsGroups: z
            .array(
              z
                .array(z.int().min(1))
                .min(2)
                .refine((val) => new Set(val).size === val.length)
                .meta({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            )
            .min(1)
            .exactOptional(),
          assetsGroupsMatrix: z
            .array(z.array(z.number()).min(2))
            .min(1)
            .meta({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            })
            .exactOptional(),
          deltaReturn: z
            .number()
            .min(0)
            .default(0.1)
            .meta({
              description:
                'The relative tolerance over the mean-variance efficient portfolio return',
            })
            .exactOptional(),
          deltaVolatility: z
            .number()
            .min(0)
            .default(0.1)
            .meta({
              description:
                'The relative tolerance over the mean-variance efficient portfolio volatility',
            })
            .exactOptional(),
          maximumAssetsGroupsWeights: z
            .array(z.number())
            .meta({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            })
            .exactOptional(),
          maximumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          maximumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            })
            .exactOptional(),
          minimumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          minimumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            })
            .exactOptional(),
          portfolioReturn: z
            .number()
            .meta({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            })
            .exactOptional(),
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            })
            .exactOptional(),
          riskTolerance: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: z.object({
          assetsGroups: z
            .array(
              z
                .array(z.int().min(1))
                .min(2)
                .refine((val) => new Set(val).size === val.length)
                .meta({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            )
            .min(1)
            .exactOptional(),
          assetsGroupsMatrix: z
            .array(z.array(z.number()).min(2))
            .min(1)
            .meta({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            })
            .exactOptional(),
          maximumAssetsGroupsWeights: z
            .array(z.number())
            .meta({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            })
            .exactOptional(),
          maximumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          maximumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            })
            .exactOptional(),
          minimumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          minimumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            })
            .exactOptional(),
          portfolioReturn: z
            .number()
            .meta({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            })
            .exactOptional(),
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            })
            .exactOptional(),
          riskTolerance: z
            .number()
            .min(0)
            .meta({
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            })
            .exactOptional(),
        }),
        subsetPortfolios: z
          .int()
          .min(1)
          .default(128)
          .meta({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          })
          .exactOptional(),
        subsetPortfoliosAggregationMethod: z
          .enum(['average', 'median'])
          .default('average')
          .meta({ description: 'The method to aggregate the subset portfolios' })
          .exactOptional(),
        subsetPortfoliosEnumerationMethod: z
          .enum(['complete', 'randomSampling'])
          .default('randomSampling')
          .meta({ description: 'The method to enumerate the subset portfolios' })
          .exactOptional(),
        subsetSize: z
          .int()
          .min(2)
          .meta({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumCorrelation: t.procedure
    .input(
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
          }),
        assetsVolatilities: z
          .array(z.number().min(0))
          .min(2)
          .meta({
            description:
              'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
          }),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumUlcerIndex: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVariance: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
          .exactOptional(),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceDiversified: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
          .exactOptional(),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            deltaReturn: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description:
                  'The relative tolerance over the minimum variance portfolio return, if applicable',
              })
              .exactOptional(),
            deltaVolatility: z
              .number()
              .min(0)
              .default(0.1)
              .meta({
                description:
                  'The relative tolerance over the minimum variance portfolio volatility',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBased: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: z
          .array(z.number())
          .min(1)
          .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
          .exactOptional(),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
        subsetPortfolios: z
          .int()
          .min(1)
          .default(128)
          .meta({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          })
          .exactOptional(),
        subsetPortfoliosAggregationMethod: z
          .enum(['average', 'median'])
          .default('average')
          .meta({ description: 'The method to aggregate the subset portfolios' })
          .exactOptional(),
        subsetPortfoliosEnumerationMethod: z
          .enum(['complete', 'randomSampling'])
          .default('randomSampling')
          .meta({ description: 'The method to enumerate the subset portfolios' })
          .exactOptional(),
        subsetSize: z
          .int()
          .min(2)
          .meta({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMostDiversified: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        constraints: z
          .object({
            assetsGroups: z
              .array(
                z
                  .array(z.int().min(1))
                  .min(2)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              )
              .min(1)
              .exactOptional(),
            assetsGroupsMatrix: z
              .array(z.array(z.number()).min(2))
              .min(1)
              .meta({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              })
              .exactOptional(),
            maximumAssetsGroupsWeights: z
              .array(z.number())
              .meta({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              })
              .exactOptional(),
            maximumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            maximumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              })
              .exactOptional(),
            minimumAssetsWeights: z
              .array(z.number().min(0).max(1))
              .meta({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              })
              .exactOptional(),
            minimumPortfolioExposure: z
              .number()
              .min(0)
              .max(1)
              .default(1)
              .meta({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsWeights: z
          .array(z.number().min(0).max(1))
          .min(2)
          .meta({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingDriftWeight: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(1)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioValues: z
              .array(z.number().min(0))
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingFixedWeight: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
        portfolios: z
          .array(
            z.object({
              assetsWeights: z
                .array(z.number().min(0).max(1))
                .min(1)
                .meta({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioValues: z
              .array(z.number().min(0))
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingRandomWeight: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
        portfolios: z
          .int()
          .min(1)
          .default(25)
          .meta({ description: 'The number of portfolios to simulate' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        portfolios: z.array(
          z.object({
            portfolioValues: z
              .array(z.number().min(0))
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
