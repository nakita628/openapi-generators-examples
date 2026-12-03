import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssetsAnalysisAbsorptionRatio: t.procedure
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
          assetsCovarianceMatrixEigenvectors: Schema.optionalKey(
            Schema.Struct({
              eigenvectorsRetained: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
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
          assetsAbsorptionRatio: Schema.Number.annotate({
            description: 'The absorption ratio of the universe of assets',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsAnalysisTurbulenceIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          assetsAverageReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
            }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsTurbulenceIndex: Schema.Number.annotate({
            description: 'the turbulence index of the universe of assets',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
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
          }),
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
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixBounds: t.procedure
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
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsGroup: Schema.Array(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2), Schema.isUnique())
            .annotate({
              description:
                'assetsGroup[k] is the indexes of the assets belonging to the assets group',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrixLowerBounds: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
            }),
          assetsCorrelationMatrixUpperBounds: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDenoised: t.procedure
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
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsCorrelationMatrixAspectRatio: Schema.Number.check(Schema.isGreaterThan(0)).annotate(
            {
              description:
                'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
            },
          ),
          denoisingMethod: Schema.Literal('eigenvaluesClipping')
            .pipe(Schema.withDecodingDefault(Effect.succeed('eigenvaluesClipping')))
            .annotate({ description: 'The method used to denoise the asset correlation matrix' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDistance: t.procedure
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
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          distanceMetric: Schema.Literals(['euclidean', 'correlationMatrix', 'bures'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('euclidean')))
            .annotate({
              description:
                'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
            }),
          referenceCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrixDistance: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ description: 'The computed distance between the two correlation matrices' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixEffectiveRank: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrixEffectiveRank: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The effective rank of the asset correlation matrix' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixInformativeness: t.procedure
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
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          distanceMetric: Schema.Literals(['euclidean', 'correlationMatrix', 'bures'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('euclidean')))
            .annotate({
              description:
                'The distance metric to use to compute the informativeness of the asset correlation matrix',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrixInformativeness: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ description: 'The informativeness of the asset correlation matrix' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixNearest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsApproximateCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
            }),
          assetsFixedCorrelations: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(2, 2)),
            ).annotate({
              description:
                'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixRandom: t.procedure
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
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixShrinkage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
            assetsCorrelationMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
              }),
            shrinkageFactor: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({ description: 'The shrinkage factor' }),
            targetEquicorrelationMatrix: Schema.Literals([
              'minimumEquicorrelationMatrix',
              'zeroEquicorrelationMatrix',
              'maximumEquicorrelationMatrix',
            ]).annotate({ description: 'The shrinkage target correlation matrix' }),
          }),
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
            assetsCorrelationMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
              }),
            shrinkageFactor: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
            targetCorrelationMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
              }),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixTheoryImplied: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetHierarchicalClassification: Schema.Array(
                Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(4))
                .annotate({
                  description:
                    'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
                }),
            }),
          ).check(Schema.isMinLength(2)),
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          clusteringMethod: Schema.Literals([
            'singleLinkage',
            'averageLinkage',
            'completeLinkage',
            'wardLinkage',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('averageLinkage')))
            .annotate({ description: 'The hierarchical clustering method to use' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixValidation: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.Literals([
            'valid correlation matrix',
            'invalid correlation matrix - non symmetric matrix',
            'invalid correlation matrix - non positive diagonal elements',
            'invalid correlation matrix - non positive semi-definite matrix',
          ]).annotate({
            description: 'Indicates whether the matrix is a valid correlation matrix',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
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
          }),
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
            assetsVariances: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
              .check(Schema.isMinLength(2))
              .annotate({ description: 'assetsVariances[i] is the variance of the asset i' }),
          }),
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
            assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
              .check(Schema.isMinLength(2))
              .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixEffectiveRank: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCovarianceMatrixEffectiveRank: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The effective rank of the asset covariance matrix' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixExponentiallyWeighted: t.procedure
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
          decayFactor: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.94)))
            .annotate({ description: 'The exponential decay factor' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixValidation: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.Literals([
            'valid covariance matrix',
            'invalid covariance matrix - non symmetric matrix',
            'invalid covariance matrix - non positive diagonal elements',
            'invalid covariance matrix - non positive semi-definite matrix',
          ]).annotate({ description: 'Indicates whether the matrix is a valid covariance matrix' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsKurtosis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetKurtosis: Schema.Number.annotate({ description: 'The kurtosis of the asset' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjusted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetDividends: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description: 'The dividend amount distributed by the asset at the date t',
                    }),
                    date: Schema.String.annotate({
                      description:
                        'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    }),
                  }),
                ).annotate({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                }),
              ),
              assetPrices: Schema.Array(
                Schema.Struct({
                  close: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                    description: 'The unadjusted close price of the asset at the date t',
                  }),
                  date: Schema.String.annotate({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date: Schema.String.annotate({
                      description:
                        'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    }),
                    factor: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description: 'The split factor of the asset at the date t',
                    }),
                  }),
                ).annotate({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetAdjustedPrices: Schema.Array(
                Schema.Struct({
                  date: Schema.String.annotate({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
                  dividendAdjustedClose: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description:
                        'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    }),
                  ),
                  fullyAdjustedClose: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                    description:
                      'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  }),
                  splitAdjustedClose: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description:
                        'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    }),
                  ),
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
                }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjustedForward: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetDividends: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description: 'The dividend amount distributed by the asset at the date t',
                    }),
                    date: Schema.String.annotate({
                      description:
                        'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    }),
                  }),
                ).annotate({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                }),
              ),
              assetPrices: Schema.Array(
                Schema.Struct({
                  close: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                    description: 'The unadjusted close price of the asset at the date t',
                  }),
                  date: Schema.String.annotate({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    date: Schema.String.annotate({
                      description:
                        'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    }),
                    factor: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description: 'The split factor of the asset at the date t',
                    }),
                  }),
                ).annotate({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetAdjustedPrices: Schema.Array(
                Schema.Struct({
                  date: Schema.String.annotate({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
                  dividendAdjustedClose: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description:
                        'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    }),
                  ),
                  fullyAdjustedClose: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                    description:
                      'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  }),
                  splitAdjustedClose: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                      description:
                        'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    }),
                  ),
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
                }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturns: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number).annotate({
                description:
                  'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsAverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(1))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetAverageReturn: Schema.Number.annotate({
                description: 'The arithmetic average return of the asset',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsSimulationBootstrap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
                }),
            }),
          ).check(Schema.isMinLength(2)),
          bootstrapAverageBlockLength: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
            }),
          ),
          bootstrapBlockLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
            }),
          ),
          bootstrapMethod: Schema.Literals(['iid', 'circularBlock', 'stationaryBlock'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('stationaryBlock')))
            .annotate({ description: 'The bootstrap method to use' }),
          simulations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The number of simulations to perform' }),
          simulationsLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulations: Schema.Array(
            Schema.Struct({
              assets: Schema.Array(
                Schema.Struct({
                  assetReturns: Schema.Array(Schema.Number).annotate({
                    description:
                      'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                  }),
                }),
              ).annotate({ description: 'assets[i] is the data for the i-th asset' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsSkewness: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(3))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetSkewness: Schema.Number.annotate({ description: 'The skewness of the asset' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVariance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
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
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The asset volatility',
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
          assets: Schema.Array(
            Schema.Struct({
              assetVariance: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The variance of the asset',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVolatility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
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
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetVariance: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'The asset variance',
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
          assets: Schema.Array(
            Schema.Struct({
              assetVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The volatility of the asset',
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
