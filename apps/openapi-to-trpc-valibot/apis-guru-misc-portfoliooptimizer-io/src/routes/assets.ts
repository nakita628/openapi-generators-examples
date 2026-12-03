import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssetsAnalysisAbsorptionRatio: t.procedure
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
        assetsCovarianceMatrixEigenvectors: v.optional(
          v.partial(
            v.object({
              eigenvectorsRetained: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsAbsorptionRatio: v.pipe(
          v.number(),
          v.description('The absorption ratio of the universe of assets'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsAnalysisTurbulenceIndex: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        assetsAverageReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
          ),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsTurbulenceIndex: v.pipe(
          v.number(),
          v.description('the turbulence index of the universe of assets'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrix: t.procedure
    .input(
      v.union([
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
        }),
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
        }),
      ]),
    )
    .output(
      v.object({
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixBounds: t.procedure
    .input(
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        assetsGroup: v.pipe(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.minLength(2),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'assetsGroup[k] is the indexes of the assets belonging to the assets group',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrixLowerBounds: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
          ),
        ),
        assetsCorrelationMatrixUpperBounds: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDenoised: t.procedure
    .input(
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        assetsCorrelationMatrixAspectRatio: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description(
            'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
          ),
        ),
        denoisingMethod: v.pipe(
          v.optional(v.literal('eigenvaluesClipping'), 'eigenvaluesClipping'),
          v.description('The method used to denoise the asset correlation matrix'),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDistance: t.procedure
    .input(
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        distanceMetric: v.pipe(
          v.optional(v.picklist(['euclidean', 'correlationMatrix', 'bures']), 'euclidean'),
          v.description(
            'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
          ),
        ),
        referenceCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrixDistance: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The computed distance between the two correlation matrices'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixEffectiveRank: t.procedure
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
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrixEffectiveRank: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description('The effective rank of the asset correlation matrix'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixInformativeness: t.procedure
    .input(
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        distanceMetric: v.pipe(
          v.optional(v.picklist(['euclidean', 'correlationMatrix', 'bures']), 'euclidean'),
          v.description(
            'The distance metric to use to compute the informativeness of the asset correlation matrix',
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrixInformativeness: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The informativeness of the asset correlation matrix'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixNearest: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsApproximateCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
          ),
        ),
        assetsFixedCorrelations: v.optional(
          v.pipe(
            v.array(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2))),
            v.description(
              'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixRandom: t.procedure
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
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixShrinkage: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
          assetsCorrelationMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            ),
          ),
          shrinkageFactor: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            v.description('The shrinkage factor'),
          ),
          targetEquicorrelationMatrix: v.pipe(
            v.picklist([
              'minimumEquicorrelationMatrix',
              'zeroEquicorrelationMatrix',
              'maximumEquicorrelationMatrix',
            ]),
            v.description('The shrinkage target correlation matrix'),
          ),
        }),
        v.object({
          assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
          assetsCorrelationMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            ),
          ),
          shrinkageFactor: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          targetCorrelationMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
            ),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixTheoryImplied: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetHierarchicalClassification: v.pipe(
                v.pipe(
                  v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
                  v.minLength(1),
                  v.maxLength(4),
                ),
                v.description(
                  'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
                ),
              ),
            }),
          ),
          v.minLength(2),
        ),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        clusteringMethod: v.pipe(
          v.optional(
            v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
            'averageLinkage',
          ),
          v.description('The hierarchical clustering method to use'),
        ),
      }),
    )
    .output(
      v.object({
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixValidation: t.procedure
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
      }),
    )
    .output(
      v.object({
        message: v.pipe(
          v.picklist([
            'valid correlation matrix',
            'invalid correlation matrix - non symmetric matrix',
            'invalid correlation matrix - non positive diagonal elements',
            'invalid correlation matrix - non positive semi-definite matrix',
          ]),
          v.description('Indicates whether the matrix is a valid correlation matrix'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrix: t.procedure
    .input(
      v.union([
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
        }),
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
          assetsVariances: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
            v.description('assetsVariances[i] is the variance of the asset i'),
          ),
        }),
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
          assetsVolatilities: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
            v.description('assetsVolatilities[i] is the volatility of the asset i'),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixEffectiveRank: t.procedure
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
      }),
    )
    .output(
      v.object({
        assetsCovarianceMatrixEffectiveRank: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description('The effective rank of the asset covariance matrix'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixExponentiallyWeighted: t.procedure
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
        decayFactor: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.94),
          v.description('The exponential decay factor'),
        ),
      }),
    )
    .output(
      v.object({
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixValidation: t.procedure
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
      }),
    )
    .output(
      v.object({
        message: v.pipe(
          v.picklist([
            'valid covariance matrix',
            'invalid covariance matrix - non symmetric matrix',
            'invalid covariance matrix - non positive diagonal elements',
            'invalid covariance matrix - non positive semi-definite matrix',
          ]),
          v.description('Indicates whether the matrix is a valid covariance matrix'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsKurtosis: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(4)),
                v.description('assetReturns[t] is the return of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        assets: v.array(
          v.object({
            assetKurtosis: v.pipe(v.number(), v.description('The kurtosis of the asset')),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjusted: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetDividends: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The dividend amount distributed by the asset at the date t'),
                      ),
                      date: v.pipe(
                        v.string(),
                        v.description(
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'assetDividends[t] contains dividend information for the asset at the date t',
                  ),
                ),
              ),
              assetPrices: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      close: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The unadjusted close price of the asset at the date t'),
                      ),
                      date: v.pipe(
                        v.string(),
                        v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                      ),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'assetPrices[t] contains price information for the asset at the date t',
                ),
              ),
              assetSplits: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      date: v.pipe(
                        v.string(),
                        v.description(
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                        ),
                      ),
                      factor: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The split factor of the asset at the date t'),
                      ),
                    }),
                  ),
                  v.description(
                    'assetSplits[t] contains split information for the asset at the date t',
                  ),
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
        assets: v.array(
          v.object({
            assetAdjustedPrices: v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    date: v.pipe(
                      v.string(),
                      v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                    ),
                    dividendAdjustedClose: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description(
                          'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                        ),
                      ),
                    ),
                    fullyAdjustedClose: v.pipe(
                      v.pipe(v.number(), v.gtValue(0)),
                      v.description(
                        'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                      ),
                    ),
                    splitAdjustedClose: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description(
                          'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                        ),
                      ),
                    ),
                  }),
                ),
                v.minLength(1),
              ),
              v.description(
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjustedForward: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetDividends: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The dividend amount distributed by the asset at the date t'),
                      ),
                      date: v.pipe(
                        v.string(),
                        v.description(
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'assetDividends[t] contains dividend information for the asset at the date t',
                  ),
                ),
              ),
              assetPrices: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      close: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The unadjusted close price of the asset at the date t'),
                      ),
                      date: v.pipe(
                        v.string(),
                        v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                      ),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'assetPrices[t] contains price information for the asset at the date t',
                ),
              ),
              assetSplits: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      date: v.pipe(
                        v.string(),
                        v.description(
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                        ),
                      ),
                      factor: v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description('The split factor of the asset at the date t'),
                      ),
                    }),
                  ),
                  v.description(
                    'assetSplits[t] contains split information for the asset at the date t',
                  ),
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
        assets: v.array(
          v.object({
            assetAdjustedPrices: v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    date: v.pipe(
                      v.string(),
                      v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                    ),
                    dividendAdjustedClose: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description(
                          'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                        ),
                      ),
                    ),
                    fullyAdjustedClose: v.pipe(
                      v.pipe(v.number(), v.gtValue(0)),
                      v.description(
                        'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                      ),
                    ),
                    splitAdjustedClose: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.gtValue(0)),
                        v.description(
                          'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                        ),
                      ),
                    ),
                  }),
                ),
                v.minLength(1),
              ),
              v.description(
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturns: t.procedure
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
      }),
    )
    .output(
      v.object({
        assets: v.array(
          v.object({
            assetReturns: v.pipe(
              v.array(v.number()),
              v.description(
                'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsAverage: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(1)),
                v.description('assetReturns[t] is the return of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        assets: v.array(
          v.object({
            assetAverageReturn: v.pipe(
              v.number(),
              v.description('The arithmetic average return of the asset'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsSimulationBootstrap: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
                ),
              ),
            }),
          ),
          v.minLength(2),
        ),
        bootstrapAverageBlockLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(1)),
            v.description(
              "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
            ),
          ),
        ),
        bootstrapBlockLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
            ),
          ),
        ),
        bootstrapMethod: v.pipe(
          v.optional(v.picklist(['iid', 'circularBlock', 'stationaryBlock']), 'stationaryBlock'),
          v.description('The bootstrap method to use'),
        ),
        simulations: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
          v.description('The number of simulations to perform'),
        ),
        simulationsLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        simulations: v.array(
          v.object({
            assets: v.pipe(
              v.array(
                v.object({
                  assetReturns: v.pipe(
                    v.array(v.number()),
                    v.description(
                      'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                    ),
                  ),
                }),
              ),
              v.description('assets[i] is the data for the i-th asset'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsSkewness: t.procedure
    .input(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(3)),
                v.description('assetReturns[t] is the return of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({
        assets: v.array(
          v.object({
            assetSkewness: v.pipe(v.number(), v.description('The skewness of the asset')),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVariance: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description('assetReturns[t] is the return of the asset at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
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
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetVolatility: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The asset volatility'),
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
        assets: v.array(
          v.object({
            assetVariance: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The variance of the asset'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVolatility: t.procedure
    .input(
      v.union([
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description('assetReturns[t] is the return of the asset at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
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
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetVariance: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('The asset variance'),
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
        assets: v.array(
          v.object({
            assetVolatility: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The volatility of the asset'),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
