import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const portfolioRouter = t.router({
  postPortfolioAnalysisAlpha: t.procedure
    .input(
      v.union([
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.optional(
            v.pipe(
              v.number(),
              v.description('The risk free rate, assumed to be constant for any time t'),
            ),
          ),
        }),
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeReturns: v.optional(
            v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description(
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
              ),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioAlpha: v.pipe(
                v.number(),
                v.description(
                  "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisBeta: t.procedure
    .input(
      v.union([
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.optional(
            v.pipe(
              v.number(),
              v.description('The risk free rate, assumed to be constant for any time t'),
            ),
          ),
        }),
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeReturns: v.optional(
            v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description(
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
              ),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioBeta: v.pipe(
                v.number(),
                v.description(
                  'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisConditionalValueAtRisk: t.procedure
    .input(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.gtValue(0), v.ltValue(1)),
          v.description('The conditional value at risk level'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioConditionalValueAtRisk: v.pipe(
                v.number(),
                v.description('The conditional value at risk of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsReturn: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            assetsGroupsReturnContributions: v.optional(
              v.pipe(
                v.pipe(v.array(v.number()), v.minLength(1)),
                v.description(
                  'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
                ),
              ),
            ),
            assetsReturnContributions: v.pipe(
              v.pipe(v.array(v.number()), v.minLength(1)),
              v.description(
                'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsRisk: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            assetsGroupsRiskContributions: v.optional(
              v.pipe(
                v.pipe(v.array(v.number()), v.minLength(1)),
                v.description(
                  'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
                ),
              ),
            ),
            assetsRiskContributions: v.pipe(
              v.pipe(v.array(v.number()), v.minLength(1)),
              v.description(
                'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisCorrelationSpectrum: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetPrices: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioCorrelationSpectrum: v.pipe(
              v.pipe(v.array(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), v.minLength(2)),
              v.description('The correlation spectrum of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDiversificationRatio: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetPrices: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioDiversificationRatio: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The diversification ratio of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDrawdowns: t.procedure
    .input(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.array(v.pipe(v.number(), v.gtValue(0))),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioDrawdowns: v.pipe(
              v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(1)),
              v.description(
                'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
              ),
            ),
            portfolioWorstDrawdowns: v.pipe(
              v.array(
                v.object({
                  drawdownBottom: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  drawdownDepth: v.pipe(v.number(), v.minValue(0)),
                  drawdownEnd: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  drawdownStart: v.pipe(v.number(), v.integer(), v.minValue(0)),
                }),
              ),
              v.minLength(1),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisEffectiveNumberOfBets: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        factorsExtractionMethod: v.pipe(
          v.optional(
            v.picklist([
              'principalComponentAnalysis',
              'exactMinimumLinearTorsion',
              'approximateMinimumLinearTorsion',
            ]),
            'exactMinimumLinearTorsion',
          ),
          v.description(
            'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioEffectiveNumberOfBets: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The effective number of bets of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisFactorsExposures: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          factors: v.optional(
            v.pipe(
              v.array(
                v.object({
                  factorReturns: v.pipe(
                    v.pipe(v.array(v.number()), v.minLength(2)),
                    v.description(
                      'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                    ),
                  ),
                }),
              ),
              v.minLength(1),
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.check((input) => ['factorReturns'].every((key) => key in input)),
      ),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioAlpha: v.pipe(
                v.number(),
                v.description(
                  'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
                ),
              ),
              portfolioBetas: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(1)),
                v.description(
                  'The portfolio betas, which correspond to the portfolio factor exposures',
                ),
              ),
              portfolioRSquared: v.pipe(
                v.number(),
                v.description(
                  'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceEfficientFrontier: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(2)), 25),
          v.description(
            'The number of portfolios to compute on the mean-variance efficient frontier',
          ),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
              portfolioReturn: v.pipe(
                v.number(),
                v.description('The arithmetic return of the portfolio'),
              ),
              portfolioVolatility: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The volatility of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(2)), 25),
          v.description(
            'The number of portfolios to compute on the mean-variance minimum variance frontier',
          ),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
              portfolioReturn: v.pipe(
                v.number(),
                v.description('The arithmetic return of the portfolio'),
              ),
              portfolioVolatility: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The volatility of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturn: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of assets'),
          ),
          assetsReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioReturn: v.pipe(
                v.number(),
                v.description('The arithmetic return of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturnsAverage: t.procedure
    .input(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.array(v.pipe(v.number(), v.gtValue(0))),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioAverageReturn: v.pipe(
              v.number(),
              v.description('The arithmetic average return of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatio: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          assetsReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioSharpeRatio: v.pipe(
                v.number(),
                v.description('The Sharpe ratio of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioBiasAdjusted: t.procedure
    .input(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioBiasAdjustedSharpeRatio: v.pipe(
                v.number(),
                v.description('The bias-adjusted Sharpe ratio of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioConfidenceInterval: t.procedure
    .input(
      v.object({
        confidenceIntervalType: v.pipe(
          v.optional(v.picklist(['twoSided', 'lowerOneSided', 'upperOneSided']), 'twoSided'),
          v.description('The type of confidence interval to build'),
        ),
        confidenceLevel: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
          v.description('The confidence level of the confidence interval to build, in percentage'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioSharpeRatioConfidenceInterval: v.pipe(
                v.pipe(v.array(v.number()), v.length(2)),
                v.description(
                  'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilistic: t.procedure
    .input(
      v.union([
        v.object({
          benchmarkSharpeRatio: v.pipe(
            v.number(),
            v.description(
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.object({
          benchmarkValues: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
            v.description(
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioProbabilisticSharpeRatio: v.pipe(
                v.number(),
                v.description('The probabilistic Sharpe ratio of the portfolio, in percentage'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength: t.procedure
    .input(
      v.union([
        v.object({
          benchmarkSharpeRatio: v.pipe(
            v.number(),
            v.description(
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            ),
          ),
          confidenceLevel: v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
            v.description('The confidence level of the minimum track record length, in percentage'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.pipe(
          v.looseObject({
            benchmarkValues: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description(
                  'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
                ),
              ),
            ),
            confidenceLevel: v.pipe(
              v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
              v.description(
                'The confidence level of the minimum track record length, in percentage',
              ),
            ),
            portfolios: v.pipe(
              v.array(
                v.object({
                  portfolioValues: v.pipe(
                    v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                    v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                  ),
                }),
              ),
              v.minLength(1),
            ),
            riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
          }),
          v.check((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
        ),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioSharpeRatioMinimumTrackRecordLength: v.pipe(
                v.number(),
                v.description(
                  'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisTrackingError: t.procedure
    .input(
      v.object({
        benchmarkReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioTrackingError: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The tracking error of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerIndex: t.procedure
    .input(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioUlcerIndex: v.pipe(
              v.number(),
              v.description('The Ulcer Index of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerPerformanceIndex: t.procedure
    .input(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioUlcerPerformanceIndex: v.pipe(
              v.number(),
              v.description('The Ulcer Performance Index of the portfolio'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisValueAtRisk: t.procedure
    .input(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.gtValue(0), v.ltValue(1)),
          v.description('The value at risk level'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValueAtRisk: v.pipe(
                v.number(),
                v.description('The value at risk of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisVolatility: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioVolatility: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description('The volatility of the portfolio'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionInvestable: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        assetsGroupsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
            v.description(
              'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
            ),
          ),
        ),
        assetsMinimumNotionalValues: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.minValue(0)), 0)), v.minLength(2)),
            v.description(
              'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
            ),
          ),
        ),
        assetsMinimumPositions: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.gtValue(0)), 1)), v.minLength(2)),
            v.description(
              'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
            ),
          ),
        ),
        assetsPrices: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
          v.description('assetsPrices[i] is the price of the asset i'),
        ),
        assetsSizeLots: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.gtValue(0)), 1)), v.minLength(2)),
            v.description(
              'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
            ),
          ),
        ),
        assetsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
            v.description(
              'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
            ),
          ),
        ),
        maximumAssetsGroupsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
            v.description(
              'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
            ),
          ),
        ),
        portfolioValue: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The monetary value of the portfolio'),
        ),
      }),
    )
    .output(
      v.object({
        assetsPositions: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description(
            'assetsPositions[i] is the number of shares of the asset i in the portfolio',
          ),
        ),
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionMimicking: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                ),
              ),
            }),
          ),
          v.minLength(2),
        ),
        benchmarkReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionRandom: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
          v.description('The number of portfolios to construct'),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualRiskContributions: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        constraints: v.optional(
          v.partial(
            v.object({
              maximumAssetsWeights: v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
              minimumAssetsWeights: v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualSharpeRatioContributions: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualVolatilityWeighted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVolatilities[i] is the volatility of the asset i'),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualWeighted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParity: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        clusteringMethod: v.pipe(
          v.optional(
            v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
            'singleLinkage',
          ),
          v.description('The hierarchical clustering method to use'),
        ),
        clusteringOrdering: v.pipe(
          v.optional(v.picklist(['r-hclust', 'optimal']), 'r-hclust'),
          v.description('The order to impose on the hierarchical clustering tree leaves'),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBased: t.procedure
    .input(
      v.object({
        acrossClusterAllocationMethod: v.pipe(
          v.optional(
            v.picklist(['equalWeighting', 'inverseVolatility', 'inverseVariance']),
            'equalWeighting',
          ),
          v.description('The allocation method to use across clusters'),
        ),
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        clusteringMethod: v.pipe(
          v.optional(
            v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
            'wardLinkage',
          ),
          v.description('The hierarchical clustering method to use'),
        ),
        clusteringOrdering: v.pipe(
          v.optional(v.picklist(['r-hclust', 'optimal']), 'r-hclust'),
          v.description('The order to impose on the hierarchical clustering tree leaves'),
        ),
        clusters: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
            ),
          ),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        withinClusterAllocationMethod: v.pipe(
          v.optional(
            v.picklist(['equalWeighting', 'inverseVolatility', 'inverseVariance']),
            'equalWeighting',
          ),
          v.description('The allocation method to use within clusters'),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVarianceWeighted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVariances: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVariances[i] is the variance of the asset i'),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVolatilityWeighted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVolatilities[i] is the volatility of the asset i'),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMarketCapitalizationWeighted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsMarketCapitalizations: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description(
            'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumDecorrelation: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturn: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnDiversified: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description('The relative tolerance over the maximum return portfolio return'),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum return portfolio volatility, if applicable',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBased: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatio: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioDiversified: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum Sharpe ratio portfolio return',
              ),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndex: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficient: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientDiversified: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          deltaReturn: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
            v.description(
              'The relative tolerance over the mean-variance efficient portfolio return',
            ),
          ),
          deltaVolatility: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
            v.description(
              'The relative tolerance over the mean-variance efficient portfolio volatility',
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumCorrelation: t.procedure
    .input(
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
          ),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description(
            'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumUlcerIndex: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVariance: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceDiversified: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the minimum variance portfolio return, if applicable',
              ),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the minimum variance portfolio volatility',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBased: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMostDiversified: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.object({
        assetsWeights: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
          v.description(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingDriftWeight: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioValues: v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0))),
              v.description('portfolioValues[t] is the value of the portfolio at the time t'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingFixedWeight: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioValues: v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0))),
              v.description('portfolioValues[t] is the value of the portfolio at the time t'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingRandomWeight: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
          v.description('The number of portfolios to simulate'),
        ),
      }),
    )
    .output(
      v.object({
        portfolios: v.array(
          v.object({
            portfolioValues: v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0))),
              v.description('portfolioValues[t] is the value of the portfolio at the time t'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
