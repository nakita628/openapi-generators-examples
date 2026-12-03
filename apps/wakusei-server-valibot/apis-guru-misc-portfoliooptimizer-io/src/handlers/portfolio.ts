import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPortfolioAnalysisAlpha = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/alpha',
    tags: ['Portfolio Analysis'],
    summary: 'Alpha',
    description:
      'Compute the Jensen’s alpha of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisBeta = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/beta',
    tags: ['Portfolio Analysis'],
    summary: 'Beta',
    description:
      'Compute the beta of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisConditionalValueAtRisk = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/conditional-value-at-risk',
    tags: ['Portfolio Analysis'],
    summary: 'Conditional Value At Risk',
    description:
      'Compute the conditional value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisContributionsReturn = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/contributions/return',
    tags: ['Portfolio Analysis'],
    summary: 'Return Contributions',
    description:
      'Perform a return contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisContributionsRisk = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/contributions/risk',
    tags: ['Portfolio Analysis'],
    summary: 'Risk Contributions',
    description:
      'Perform a risk contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisCorrelationSpectrum = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/correlation-spectrum',
    tags: ['Portfolio Analysis'],
    summary: 'Correlation Spectrum',
    description:
      'Compute the correlation spectrum of one or several portfolio(s).\n\nReferences\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisDiversificationRatio = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/diversification-ratio',
    tags: ['Portfolio Analysis'],
    summary: 'Diversification Ratio',
    description:
      'Compute the diversification ratio of one or several portfolio(s).\n\nReferences\n* [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisDrawdowns = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/drawdowns',
    tags: ['Portfolio Analysis'],
    summary: 'Drawdowns',
    description:
      'Compute the drawdown function - also called the underwater equity curve -, as well as the worst 10 drawdowns of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Drawdown](https://en.wikipedia.org/wiki/Drawdown_(economics))        \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisEffectiveNumberOfBets = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/effective-number-of-bets',
    tags: ['Portfolio Analysis'],
    summary: 'Effective Number of Bets',
    description:
      'Compute the effective number of bets of one or several portfolio(s).\n\nReferences\n* [Meucci, Attilio and Santangelo, Alberto and Deguest, Romain, Risk Budgeting and Diversification Based on Optimized Uncorrelated Factors (November 10, 2015)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2276632)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisFactorsExposures = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/factors/exposures',
    tags: ['Portfolio Analysis'],
    summary: 'Factor Exposures',
    description:
      'Compute the exposures of one or several portfolio(s) to a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Measuring Factor Exposures: Uses and Abuses, Ronen Israel and Adrienne Ross, The Journal of Alternative Investments Summer 2017, 20 (1) 10-25](https://jai.pm-research.com/content/20/1/10.short) \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisMeanVarianceEfficientFrontier = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/mean-variance/efficient-frontier',
    tags: ['Portfolio Analysis'],
    summary: 'Mean-Variance Efficient Frontier',
    description:
      'Compute the discretized mean-variance efficient frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    tags: ['Portfolio Analysis'],
    summary: 'Mean-Variance Minimum Variance Frontier',
    description:
      'Compute the discretized mean-variance minimum variance frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\n> This endpoint is similar to the endpoint [`/portfolio/analysis/mean-variance/efficient-frontier`](#post-/portfolio/analysis/mean-variance/efficient-frontier), because the mean-variance efficient frontier is the "top" portion of the mean-variance minimum variance frontier.\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisReturn = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/return',
    tags: ['Portfolio Analysis'],
    summary: 'Arithmetic Return',
    description:
      'Compute the arithmetic return of one or several portfolio(s) from either:  \n* Portfolio assets arithmetic returns\n* Portfolio values\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisReturnsAverage = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/returns/average',
    tags: ['Portfolio Analysis'],
    summary: 'Arithmetic Average Return',
    description:
      'Compute the arithmetic average of the arithmetic return(s) of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisSharpeRatio = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/sharpe-ratio',
    tags: ['Portfolio Analysis / Sharpe ratio'],
    summary: 'Sharpe Ratio',
    description:
      'Compute the Sharpe ratio of one or several portfolio(s) from either:\n* Portfolio assets arithmetic returns and assets covariance matrix\n* Portfolio values\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisSharpeRatioBiasAdjusted = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    tags: ['Portfolio Analysis / Sharpe ratio'],
    summary: 'Bias-Adjusted Sharpe Ratio',
    description:
      'Compute the Sharpe ratio of one or several portfolio(s), adjusted for small sample bias.\n\nReferences\n* [Opdyke, J., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisSharpeRatioConfidenceInterval = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/sharpe-ratio/confidence-interval',
    tags: ['Portfolio Analysis / Sharpe ratio'],
    summary: 'Sharpe Ratio Confidence Interval',
    description:
      'Build a confidence interval for the Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisSharpeRatioProbabilistic = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/sharpe-ratio/probabilistic',
    tags: ['Portfolio Analysis / Sharpe ratio'],
    summary: 'Probabilistic Sharpe Ratio',
    description:
      'Compute the probabilistic Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    tags: ['Portfolio Analysis / Sharpe ratio'],
    summary: 'Minimum Track Record Length',
    description:
      'Compute the minimum track record length of one or several portfolio(s).\n\nReferences\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisTrackingError = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/tracking-error',
    tags: ['Portfolio Analysis'],
    summary: 'Tracking Error',
    description:
      'Compute the tracking error between a benchmark and one or several portfolio(s).\n\nReferences\n* [Wikipedia, Tracking error](https://en.wikipedia.org/wiki/Tracking_error) \n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisUlcerIndex = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/ulcer-index',
    tags: ['Portfolio Analysis'],
    summary: 'Ulcer Index',
    description:
      'Compute the Ulcer Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisUlcerPerformanceIndex = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/ulcer-performance-index',
    tags: ['Portfolio Analysis'],
    summary: 'Ulcer Performance Index',
    description:
      'Compute the Ulcer Performance Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisValueAtRisk = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/value-at-risk',
    tags: ['Portfolio Analysis'],
    summary: 'Value At Risk',
    description:
      'Compute the value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAnalysisVolatility = os
  .route({
    method: 'POST',
    path: '/portfolio/analysis/volatility',
    tags: ['Portfolio Analysis'],
    summary: 'Volatility',
    description:
      'Compute the volatility (i.e., standard deviation) of one or several portfolio(s) from either:  \n* Portfolio assets covariance matrix\n* Portfolio values\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation#Finance)\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioConstructionInvestable = os
  .route({
    method: 'POST',
    path: '/portfolio/construction/investable',
    tags: ['Portfolio Construction'],
    summary: 'Investable Portfolio',
    description:
      'Compute an investable portfolio as close as possible, in terms of assets weights, to a desired portfolio, taking into account:\n* The desired assets weights\n* The desired assets groups weights\n* The desired maximum assets groups weights\n* The prices of the assets\n* The portfolio value\n* The requirement to purchase some assets by round lots or by odd lots\n* The possibility to purchase some assets by a fractional quantity of shares\n* The requirement to purchase a minimum number of shares, or a minimum monetary value, for some assets\n\nReferences\n* [Steiner, Andreas, Accuracy and Rounding in Portfolio Construction](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2261131)\n',
  })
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
        v.description('assetsPositions[i] is the number of shares of the asset i in the portfolio'),
      ),
      assetsWeights: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
        v.description(
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioConstructionMimicking = os
  .route({
    method: 'POST',
    path: '/portfolio/construction/mimicking',
    tags: ['Portfolio Construction'],
    summary: 'Mimicking Portfolio',
    description:
      'Construct a portfolio as close as possible, in terms of returns, to a benchmark, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences \n* Konstantinos Benidis, Yiyong Feng, Daniel P. Palomar, Optimization Methods for Financial Index Tracking: From Theory to Practice, now publishers Inc (7 juin 2018)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioConstructionRandom = os
  .route({
    method: 'POST',
    path: '/portfolio/construction/random',
    tags: ['Portfolio Construction'],
    summary: 'Random Portfolio',
    description:
      'Construct one or several random portfolio(s), optionally subject to:       \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> Because of the nature of the endpoint, subsequent calls with the same input data will result in different output data.\n\nReferences\n* [William Thornton Shaw, Monte Carlo Portfolio Optimization for General Investor Risk-Return Objectives and Arbitrary Return Distributions: A Solution for Long-Only Portfolios](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1680224)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationEqualRiskContributions = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/equal-risk-contributions',
    tags: ['Portfolio Optimization'],
    summary: 'Equal Risk Contributions Portfolio',
    description:
      'Compute the asset weights of the equal risk contributions portfolio, optionally subject to:  \n* Minimum and maximum weights constraints  \n\nReferences\n * [Richard, Jean-Charles and Roncalli, Thierry, Constrained Risk Budgeting Portfolios: Theory, Algorithms, Applications & Puzzles](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3331184)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationEqualSharpeRatioContributions = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/equal-sharpe-ratio-contributions',
    tags: ['Portfolio Optimization'],
    summary: 'Equal Sharpe Ratio Contributions Portfolio',
    description:
      'Compute the asset weights of the equal Sharpe Ratio contributions portfolio.\n\nReferences\n * [Andreas Steiner, Sharpe Ratio Contribution and Attribution Analysis](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1839166")\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationEqualVolatilityWeighted = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/equal-volatility-weighted',
    tags: ['Portfolio Optimization'],
    summary: 'Equal Volatility Weighted Portfolio',
    description:
      'Compute the asset weights of the equal volatility-weighted portfolio.\n\nReferences\n * [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationEqualWeighted = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/equal-weighted',
    tags: ['Portfolio Optimization'],
    summary: 'Equal Weighted Portfolio',
    description:
      'Compute the asset weights of the equal-weighted portfolio.\n\nReferences\n * [Victor DeMiguel and al., Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?](https://academic.oup.com/rfs/article-abstract/22/5/1915/1592901?redirectedFrom=fulltext)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationHierarchicalRiskParity = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/hierarchical-risk-parity',
    tags: ['Portfolio Optimization'],
    summary: 'Hierarchical Risk Parity Portfolio',
    description:
      'Compute the asset weights of the hierarchical risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Lopez de Prado, M. (2016). Building diversified portfolios that outperform out-of-sample. Journal of Portfolio Management, 42(4), 59–69](https://jpm.pm-research.com/content/42/4/59)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationHierarchicalRiskParityClusteringBased = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    tags: ['Portfolio Optimization'],
    summary: 'Hierarchical Clustering-Based Risk Parity Portfolio',
    description:
      'Compute the asset weights of the hierarchical clustering-based risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Machine Learning for Asset Management: New Developments and Financial Applications, Emmanuel Jurczenko, Chapter 9, Harald Lohre,Carsten Rother,Kilian Axel Schäfer, Hierarchical Risk Parity: Accounting for Tail Dependencies in Multi-asset Multi-factor Allocations](https://onlinelibrary.wiley.com/doi/10.1002/9781119751182.ch9)\n * [Thomas Raffinot, Hierarchical Clustering-Based Asset Allocation, The Journal of Portfolio Management Multi-Asset Special Issue 2018, 44 (2) 89-99](https://jpm.pm-research.com/content/44/2/89.abstract)\n * [Raffinot, Thomas, The Hierarchical Equal Risk Contribution Portfolio](https://ssrn.com/abstract=3237540)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationInverseVarianceWeighted = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/inverse-variance-weighted',
    tags: ['Portfolio Optimization'],
    summary: 'Inverse Variance Weighted Portfolio',
    description:
      'Compute the asset weights of the inverse variance-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationInverseVolatilityWeighted = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/inverse-volatility-weighted',
    tags: ['Portfolio Optimization'],
    summary: 'Inverse Volatility Weighted Portfolio',
    description:
      'Compute the asset weights of the inverse volatility-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMarketCapitalizationWeighted = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/market-capitalization-weighted',
    tags: ['Portfolio Optimization'],
    summary: 'Market Capitalization Weighted Portfolio',
    description:
      'Compute the asset weights of the market capitalization-weighted portfolio.\n\nReferences\n * [Wikipedia, Capitalization-weighted Index](https://en.wikipedia.org/wiki/Capitalization-weighted_index)\n',
  })
  .input(
    v.object({
      assets: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2)),
        v.description('The number of assets'),
      ),
      assetsMarketCapitalizations: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
        v.description('assetsMarketCapitalizations[i] is the market capitalization of the asset i'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumDecorrelation = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-decorrelation',
    tags: ['Portfolio Optimization'],
    summary: 'Maximum Decorrelation Portfolio',
    description:
      'Compute the asset weights of the maximum decorrelation portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [F. Goltz, S. Sivasubramanian, Scientific Beta Maximum Decorrelation Indices](http://www.scientificbeta.com/download/file/scientific-beta-max-decorrelation-indices)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumReturn = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-return',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Maximum Return Portfolio',
    description:
      'Compute the asset weights of the maximum return portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumReturnDiversified = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-return/diversified',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Diversified Maximum Return Portfolio',
    description:
      'Compute the asset weights of the diversified maximum return portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumReturnSubsetResamplingBased = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-return/subset-resampling-based',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Subset Resampling-Based Maximum Return Portfolio',
    description:
      'Compute the asset weights of the subset resampling-based maximum return portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumSharpeRatio = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-sharpe-ratio',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Maximum Sharpe Ratio Portfolio',
    description:
      'Compute the asset weights of the maximum Sharpe ratio portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumSharpeRatioDiversified = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Diversified Maximum Sharpe Ratio Portfolio',
    description:
      'Compute the asset weights of the diversified maximum Sharpe ratio portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
            v.description('The relative tolerance over the maximum Sharpe ratio portfolio return'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Subset Resampling-Based Maximum Sharpe Ratio Portfolio',
    description:
      'Compute the asset weights of the susbet resampling-based maximum Sharpe ratio portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMaximumUlcerPerformanceIndex = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/maximum-ulcer-performance-index',
    tags: ['Portfolio Optimization'],
    summary: 'Maximum Ulcer Performance Index Portfolio',
    description:
      'Compute the asset weights of the maximum Ulcer Performance Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nNotes:  \n* This endpoint will return an error if the maximum Ulcer Performance Index portfolio has a negative Ulcer Performance Index\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMeanVarianceEfficient = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/mean-variance-efficient',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Mean-Variance Efficient Portfolio',
    description:
      'Compute the asset weights of a mean-variance efficient portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> A mean-variance efficient portfolio is a portfolio belonging to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier).\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMeanVarianceEfficientDiversified = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/mean-variance-efficient/diversified',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Diversified Mean-Variance Efficient Portfolio',
    description:
      'Compute the asset weights of a diversified mean-variance efficient portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\n> A diversified mean-variance efficient portfolio does NOT belong to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier), but is close to this frontier.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
          v.description('The relative tolerance over the mean-variance efficient portfolio return'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Subset Resampling-Based Mean-Variance Efficient Portfolio',
    description:
      'Compute the asset weights of a subset resampling-based  mean-variance efficient portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMinimumCorrelation = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/minimum-correlation',
    tags: ['Portfolio Optimization'],
    summary: 'Minimum Correlation Portfolio',
    description:
      'Compute the asset weights of the (heuristic) minimum correlation portfolio, which is a portfolio built using the Minimum Correlation Algorithm discovered by [David Varadi](https://cssanalytics.wordpress.com/).\n\nReferences\n * [CSSA, Minimum Correlation Algorithm Paper Release](https://cssanalytics.wordpress.com/2012/09/21/minimum-correlation-algorithm-paper-release/)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMinimumUlcerIndex = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/minimum-ulcer-index',
    tags: ['Portfolio Optimization'],
    summary: 'Minimum Ulcer Index Portfolio',
    description:
      'Compute the asset weights of the minimum Ulcer Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMinimumVariance = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/minimum-variance',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Minimum Variance Portfolio',
    description:
      'Compute the asset weights of the minimum variance portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMinimumVarianceDiversified = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/minimum-variance/diversified',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Diversified Minimum Variance Portfolio',
    description:
      'Compute the asset weights of the diversified minimum variance portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
            v.description('The relative tolerance over the minimum variance portfolio volatility'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBased = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/minimum-variance/subset-resampling-based',
    tags: ['Portfolio Optimization / Mean-Variance'],
    summary: 'Subset Resampling-Based Minimum Variance Portfolio',
    description:
      'Compute the asset weights of the subset resampling-based minimum variance portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioOptimizationMostDiversified = os
  .route({
    method: 'POST',
    path: '/portfolio/optimization/most-diversified',
    tags: ['Portfolio Optimization'],
    summary: 'Most Diversified Portfolio',
    description:
      'Compute the asset weights of the most diversified portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioSimulationRebalancingDriftWeight = os
  .route({
    method: 'POST',
    path: '/portfolio/simulation/rebalancing/drift-weight',
    tags: ['Portfolio Simulation'],
    summary: 'Drift-weight Portfolio Rebalancing',
    description:
      'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being never rebalanced (a.k.a. buy and hold).\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioSimulationRebalancingFixedWeight = os
  .route({
    method: 'POST',
    path: '/portfolio/simulation/rebalancing/fixed-weight',
    tags: ['Portfolio Simulation'],
    summary: 'Fixed-weight Portfolio Rebalancing',
    description:
      'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward fixed weights at the beginning of each time period.\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)        \n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioSimulationRebalancingRandomWeight = os
  .route({
    method: 'POST',
    path: '/portfolio/simulation/rebalancing/random-weight',
    tags: ['Portfolio Simulation'],
    summary: 'Random-weight Portfolio Rebalancing',
    description:
      'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward random weights at the beginning of each time period.\n\nReferences\n* [R Stein, Not fooled by randomness: Using random portfolios to analyse investment funds, Investment Analysts Journal, 43:79, 1-15, DOI: 10.1080/10293523.2014.11082564](https://www.tandfonline.com/doi/abs/10.1080/10293523.2014.11082564)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
