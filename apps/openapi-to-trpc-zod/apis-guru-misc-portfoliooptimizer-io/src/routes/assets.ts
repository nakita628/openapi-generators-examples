import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssetsAnalysisAbsorptionRatio: t.procedure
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
        assetsCovarianceMatrixEigenvectors: z
          .object({
            eigenvectorsRetained: z
              .int()
              .min(1)
              .meta({
                description:
                  'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsAbsorptionRatio: z
          .number()
          .meta({ description: 'The absorption ratio of the universe of assets' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsAnalysisTurbulenceIndex: t.procedure
    .input(
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        assetsAverageReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
          }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
          }),
        assetsReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
          }),
      }),
    )
    .output(
      z.object({
        assetsTurbulenceIndex: z
          .number()
          .meta({ description: 'the turbulence index of the universe of assets' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrix: t.procedure
    .input(
      z.xor([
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
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
      ]),
    )
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixBounds: t.procedure
    .input(
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsGroup: z
          .array(z.int().min(1))
          .min(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'assetsGroup[k] is the indexes of the assets belonging to the assets group',
          }),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrixLowerBounds: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
          }),
        assetsCorrelationMatrixUpperBounds: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDenoised: t.procedure
    .input(
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsCorrelationMatrixAspectRatio: z
          .number()
          .positive()
          .meta({
            description:
              'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
          }),
        denoisingMethod: z
          .literal('eigenvaluesClipping')
          .default('eigenvaluesClipping')
          .meta({ description: 'The method used to denoise the asset correlation matrix' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDistance: t.procedure
    .input(
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        distanceMetric: z
          .enum(['euclidean', 'correlationMatrix', 'bures'])
          .default('euclidean')
          .meta({
            description:
              'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
          })
          .exactOptional(),
        referenceCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
          }),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrixDistance: z
          .number()
          .min(0)
          .meta({ description: 'The computed distance between the two correlation matrices' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixEffectiveRank: t.procedure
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
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrixEffectiveRank: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({ description: 'The effective rank of the asset correlation matrix' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixInformativeness: t.procedure
    .input(
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        distanceMetric: z
          .enum(['euclidean', 'correlationMatrix', 'bures'])
          .default('euclidean')
          .meta({
            description:
              'The distance metric to use to compute the informativeness of the asset correlation matrix',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrixInformativeness: z
          .number()
          .min(0)
          .meta({ description: 'The informativeness of the asset correlation matrix' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixNearest: t.procedure
    .input(
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsApproximateCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
          }),
        assetsFixedCorrelations: z
          .array(z.array(z.int()).length(2))
          .meta({
            description:
              'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixRandom: t.procedure
    .input(z.object({ assets: z.int().min(2).meta({ description: 'The number of assets' }) }))
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixShrinkage: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z.int().min(2),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          shrinkageFactor: z.number().min(0).max(1).meta({ description: 'The shrinkage factor' }),
          targetEquicorrelationMatrix: z
            .enum([
              'minimumEquicorrelationMatrix',
              'zeroEquicorrelationMatrix',
              'maximumEquicorrelationMatrix',
            ])
            .meta({ description: 'The shrinkage target correlation matrix' }),
        }),
        z.object({
          assets: z.int().min(2),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          shrinkageFactor: z.number().min(0).max(1),
          targetCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
            }),
        }),
      ]),
    )
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixTheoryImplied: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetHierarchicalClassification: z
                .array(z.xor([z.string(), z.int()]))
                .min(1)
                .max(4)
                .meta({
                  description:
                    'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
                }),
            }),
          )
          .min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        clusteringMethod: z
          .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
          .default('averageLinkage')
          .meta({ description: 'The hierarchical clustering method to use' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixValidation: t.procedure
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
      }),
    )
    .output(
      z.object({
        message: z
          .enum([
            'valid correlation matrix',
            'invalid correlation matrix - non symmetric matrix',
            'invalid correlation matrix - non positive diagonal elements',
            'invalid correlation matrix - non positive semi-definite matrix',
          ])
          .meta({ description: 'Indicates whether the matrix is a valid correlation matrix' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrix: t.procedure
    .input(
      z.xor([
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
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsVariances: z
            .array(z.number().min(0))
            .min(2)
            .meta({ description: 'assetsVariances[i] is the variance of the asset i' }),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsVolatilities: z
            .array(z.number().min(0))
            .min(2)
            .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ]),
    )
    .output(
      z.object({
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixEffectiveRank: t.procedure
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
      }),
    )
    .output(
      z.object({
        assetsCovarianceMatrixEffectiveRank: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({ description: 'The effective rank of the asset covariance matrix' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixExponentiallyWeighted: t.procedure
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
        decayFactor: z
          .number()
          .positive()
          .lt(1)
          .default(0.94)
          .meta({ description: 'The exponential decay factor' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixValidation: t.procedure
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
      }),
    )
    .output(
      z.object({
        message: z
          .enum([
            'valid covariance matrix',
            'invalid covariance matrix - non symmetric matrix',
            'invalid covariance matrix - non positive diagonal elements',
            'invalid covariance matrix - non positive semi-definite matrix',
          ])
          .meta({ description: 'Indicates whether the matrix is a valid covariance matrix' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsKurtosis: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(4)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetKurtosis: z.number().meta({ description: 'The kurtosis of the asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjusted: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetDividends: z
                .array(
                  z.object({
                    amount: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The dividend amount distributed by the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                  }),
                )
                .meta({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                })
                .exactOptional(),
              assetPrices: z
                .array(
                  z.object({
                    close: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The unadjusted close price of the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description: 'The date corresponding to the date t in format YYYY-MM-DD',
                      }),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: z
                .array(
                  z.object({
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                    factor: z
                      .number()
                      .positive()
                      .meta({ description: 'The split factor of the asset at the date t' }),
                  }),
                )
                .meta({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                })
                .exactOptional(),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetAdjustedPrices: z
              .array(
                z.object({
                  date: z
                    .string()
                    .meta({
                      description: 'The date corresponding to the date t in format YYYY-MM-DD',
                    }),
                  dividendAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    })
                    .exactOptional(),
                  fullyAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                    }),
                  splitAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjustedForward: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetDividends: z
                .array(
                  z.object({
                    amount: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The dividend amount distributed by the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                  }),
                )
                .meta({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                })
                .exactOptional(),
              assetPrices: z
                .array(
                  z.object({
                    close: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The unadjusted close price of the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description: 'The date corresponding to the date t in format YYYY-MM-DD',
                      }),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: z
                .array(
                  z.object({
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                    factor: z
                      .number()
                      .positive()
                      .meta({ description: 'The split factor of the asset at the date t' }),
                  }),
                )
                .meta({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                })
                .exactOptional(),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetAdjustedPrices: z
              .array(
                z.object({
                  date: z
                    .string()
                    .meta({
                      description: 'The date corresponding to the date t in format YYYY-MM-DD',
                    }),
                  dividendAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    })
                    .exactOptional(),
                  fullyAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                    }),
                  splitAdjustedClose: z
                    .number()
                    .positive()
                    .meta({
                      description:
                        'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturns: t.procedure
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
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetReturns: z
              .array(z.number())
              .meta({
                description:
                  'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsAverage: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(1)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetAverageReturn: z
              .number()
              .meta({ description: 'The arithmetic average return of the asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsSimulationBootstrap: t.procedure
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
                    'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
                }),
            }),
          )
          .min(2),
        bootstrapAverageBlockLength: z
          .number()
          .min(1)
          .meta({
            description:
              "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
          })
          .exactOptional(),
        bootstrapBlockLength: z
          .int()
          .min(2)
          .meta({
            description:
              "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
          })
          .exactOptional(),
        bootstrapMethod: z
          .enum(['iid', 'circularBlock', 'stationaryBlock'])
          .default('stationaryBlock')
          .meta({ description: 'The bootstrap method to use' })
          .exactOptional(),
        simulations: z
          .int()
          .min(1)
          .default(25)
          .meta({ description: 'The number of simulations to perform' })
          .exactOptional(),
        simulationsLength: z
          .int()
          .min(1)
          .meta({
            description:
              'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        simulations: z.array(
          z.object({
            assets: z
              .array(
                z.object({
                  assetReturns: z
                    .array(z.number())
                    .meta({
                      description:
                        'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                    }),
                }),
              )
              .meta({ description: 'assets[i] is the data for the i-th asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsSkewness: t.procedure
    .input(
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(3)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetSkewness: z.number().meta({ description: 'The skewness of the asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVariance: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetVolatility: z.number().min(0).meta({ description: 'The asset volatility' }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetVariance: z.number().min(0).meta({ description: 'The variance of the asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVolatility: t.procedure
    .input(
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetVariance: z.number().min(0).meta({ description: 'The asset variance' }),
              }),
            )
            .min(1),
        }),
      ]),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            assetVolatility: z.number().min(0).meta({ description: 'The volatility of the asset' }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
