import { os } from '@orpc/server'
import * as z from 'zod'

export const postAssetsAnalysisAbsorptionRatio = os
  .route({
    method: 'POST',
    path: '/assets/analysis/absorption-ratio',
    tags: ['Assets / Analysis'],
    summary: 'Absorption Ratio',
    description:
      'Compute the absorption ratio associated to a universe of assets.\n\nReferences\n* [Mark Kritzman, Yuanzhen Li, Sebastien Page and Roberto Rigobon, Principal Components as a Measure of Systemic Risk, The Journal of Portfolio Management Summer 2011, 37 (4) 112-126](https://jpm.pm-research.com/content/37/4/112)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsAnalysisTurbulenceIndex = os
  .route({
    method: 'POST',
    path: '/assets/analysis/turbulence-index',
    tags: ['Assets / Analysis'],
    summary: 'Turbulence Index',
    description:
      'Compute the turbulence index associated to a universe of assets.\n\nReferences\n* [M. Kritzman, Y. Li, Skulls, Financial Turbulence, and Risk Management,Financial Analysts Journal, Volume 66, Number 5, Pages 30-41, Year 2010](https://www.tandfonline.com/doi/abs/10.2469/faj.v66.n5.3)\n* [Kinlaw, W., Turkington, D. Correlation surprise. J Asset Manag 14, 385–399 (2013)](https://link.springer.com/article/10.1057/jam.2013.27)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrix = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix',
    description:
      'Compute the Pearson asset correlation matrix from either:  \n* The asset returns\n* The asset covariance matrix\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixBounds = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/bounds',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Bounds',
    description:
      'Compute the lower bounds and the upper bounds of an asset correlation matrix associated to a given group of assets.\n \n References\n * [Kawee Numpacharoen & Kornkanok Bunwong (2013) Boundaries of Correlation Adjustment with Applications to Financial Risk Management, Applied Mathematical Finance, 20:4, 403-414](http://dx.doi.org/10.1080/1350486X.2012.723517).\n',
  })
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
          description: 'assetsGroup[k] is the indexes of the assets belonging to the assets group',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixDenoised = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/denoised',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Denoised Correlation Matrix',
    description:
      'Compute a denoised asset correlation matrix, using one of the following methods:\n * The eigenvalues clipping method, described in the first reference, which is based on random matrix theory\n \n References\n * [Laurent Laloux, Pierre Cizeau, Jean-Philippe Bouchaud, and Marc Potters, Noise Dressing of Financial Correlation Matrices, Phys. Rev. Lett. 83, 1467](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.83.1467)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixDistance = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/distance',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Distance',
    description:
      'Compute the distance between an asset correlation matrix and a reference correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the first reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the second reference\n\n References\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixEffectiveRank = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/effective-rank',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Effective Rank',
    description:
      'Compute the effective rank of an asset correlation matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixInformativeness = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/informativeness',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Informativeness',
    description:
      'Compute the informativeness of an asset correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the second reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the third reference\n\n References\n * [Austin J. Brockmeier and Tingting Mu and Sophia Ananiadou and John Y. Goulermas, Quantifying the Informativeness of Similarity Measurements, Journal of Machine Learning Research, 2017](http://jmlr.org/papers/v18/16-296.html)\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixNearest = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/nearest',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Nearest Correlation Matrix',
    description:
      'Compute the _closest_ - in terms of [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm) - asset correlation matrix to an approximate asset correlation matrix, optionally keeping a selected number of correlations fixed.\n\nReferences\n* [Nicholas J. Higham, Computing the Nearest Correlation Matrix—A Problem from Finance, IMA J. Numer. Anal. 22, 329–343, 2002.](http://www.maths.manchester.ac.uk/~higham/narep/narep369.pdf)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixRandom = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/random',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Random Correlation Matrix',
    description:
      'Generate an asset correlation matrix uniformly at random over the space of positive definite correlation matrices.\n\nReferences\n* [Joe, H., Generating random correlation matrices based on partial correlations. Journal of Multivariate Analysis, 2006, 97, 2177-2189](https://www.sciencedirect.com/science/article/pii/S0047259X05000886)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixShrinkage = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/shrinkage',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Shrinkage',
    description:
      'Compute an asset correlation matrix as a convex linear combination of an asset correlation matrix and a target correlation matrix, the target correlation matrix being either:  \n * An equicorrelation matrix made of 1\n * An equicorrelation matrix made of 0\n * An equicorrelation matrix made of -1/(n-1), with n the number of assets\n * A provided correlation matrix\n \n References\n * [Steiner, Andreas, Manipulating Valid Correlation Matrices](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1878165)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixTheoryImplied = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/theory-implied',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Theory-Implied Correlation Matrix',
    description:
      'Compute the theory-implied asset correlation matrix associated with:\n* A hierarchical classification of a universe of assets\n* An asset correlation matrix\n\nReferences\n* [Lopez de Prado, Marcos Estimation of Theory-Implied Correlation Matrices (November 9, 2019)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3484152)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCorrelationMatrixValidation = os
  .route({
    method: 'POST',
    path: '/assets/correlation/matrix/validation',
    tags: ['Assets / Correlation Matrix'],
    summary: 'Correlation Matrix Validation',
    description:
      'Validate whether a matrix is an asset correlation matrix.\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCovarianceMatrix = os
  .route({
    method: 'POST',
    path: '/assets/covariance/matrix',
    tags: ['Assets / Covariance Matrix'],
    summary: 'Covariance Matrix',
    description:
      'Compute the covariance matrix of assets from either:  \n* The asset correlation matrix and their volatilities (i.e., standard deviations)\n* The asset correlation matrix and their variances\n* The asset returns\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCovarianceMatrixEffectiveRank = os
  .route({
    method: 'POST',
    path: '/assets/covariance/matrix/effective-rank',
    tags: ['Assets / Covariance Matrix'],
    summary: 'Covariance Matrix Effective Rank',
    description:
      'Compute the effective rank of an asset covariance matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCovarianceMatrixExponentiallyWeighted = os
  .route({
    method: 'POST',
    path: '/assets/covariance/matrix/exponentially-weighted',
    tags: ['Assets / Covariance Matrix'],
    summary: 'Exponentially Weighted Covariance Matrix',
    description:
      'Compute an exponentially weighted covariance matrix of assets returns.\n\nReferences\n* [RiskMetrics Group. Longerstaey, J. (1996). RiskMetrics technical document, Technical Report fourth edition](https://www.msci.com/documents/10199/5915b101-4206-4ba0-aee2-3449d5c7e95a)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsCovarianceMatrixValidation = os
  .route({
    method: 'POST',
    path: '/assets/covariance/matrix/validation',
    tags: ['Assets / Covariance Matrix'],
    summary: 'Covariance Matrix Validation',
    description:
      'Validate whether a matrix is a covariance matrix.\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsKurtosis = os
  .route({
    method: 'POST',
    path: '/assets/kurtosis',
    tags: ['Assets / Kurtosis'],
    summary: 'Kurtosis',
    description:
      'Compute the kurtosis of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Kurtosis](https://en.wikipedia.org/wiki/Kurtosis)\n',
  })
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
        z.object({ assetKurtosis: z.number().meta({ description: 'The kurtosis of the asset' }) }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsPricesAdjusted = os
  .route({
    method: 'POST',
    path: '/assets/prices/adjusted',
    tags: ['Assets / Prices'],
    summary: 'Adjusted Prices',
    description:
      'Compute the backward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the last date for which unadjusted prices are available, which implies that:\n* The price on the last date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the last date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
  })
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
                    .meta({ description: 'The unadjusted close price of the asset at the date t' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsPricesAdjustedForward = os
  .route({
    method: 'POST',
    path: '/assets/prices/adjusted/forward',
    tags: ['Assets / Prices'],
    summary: 'Forward-Adjusted Prices',
    description:
      'Compute the forward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the first date for which unadjusted prices are available, which implies that:\n* The price on the first date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the first date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
  })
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
                    .meta({ description: 'The unadjusted close price of the asset at the date t' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsReturns = os
  .route({
    method: 'POST',
    path: '/assets/returns',
    tags: ['Assets / Returns'],
    summary: 'Arithmetic Returns',
    description:
      'Compute the arithmetic return(s) of one or several asset(s) for one or several time period(s).\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsReturnsAverage = os
  .route({
    method: 'POST',
    path: '/assets/returns/average',
    tags: ['Assets / Returns'],
    summary: 'Arithmetic Average Return',
    description:
      'Compute the arithmetic average of the return(s) of one or several asset(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsReturnsSimulationBootstrap = os
  .route({
    method: 'POST',
    path: '/assets/returns/simulation/bootstrap',
    tags: ['Assets / Returns Simulation'],
    summary: 'Bootstrap',
    description:
      'Simulate the return(s) of one or several asset(s) for one or several time period(s) using a bootstrap method.\n\nReferences\n* [Efron, B. (1979), Bootstrap methods: Another look at the jackknife, The Annals of Statistics 7, 1-26](https://projecteuclid.org/journals/annals-of-statistics/volume-7/issue-1/Bootstrap-Methods-Another-Look-at-the-Jackknife/10.1214/aos/1176344552.full)\n* [Politis, D. N. and Romano, J. P., A circular block resampling procedure for stationary data, in R. Lepage and L. Billard, eds, Exploring the Limits of Bootstrap, Wiley, New York, pp. 263-270](https://statistics.stanford.edu/technical-reports/circular-block-resampling-procedure-stationary-data)\n* [Politis, D. N. and Romano, J. P., The stationary bootstrap, Journal of the American Statistical Association 89, 1303-1313](https://www.jstor.org/stable/2290993)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsSkewness = os
  .route({
    method: 'POST',
    path: '/assets/skewness',
    tags: ['Assets / Skewness'],
    summary: 'Skewness',
    description:
      'Compute the skewness of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Skewness](https://en.wikipedia.org/wiki/Skewness)\n',
  })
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
        z.object({ assetSkewness: z.number().meta({ description: 'The skewness of the asset' }) }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsVariance = os
  .route({
    method: 'POST',
    path: '/assets/variance',
    tags: ['Assets / Variance'],
    summary: 'Variance',
    description:
      'Compute the variance of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset volatility(ies)\n\nReferences\n* [Wikipedia, Variance](https://en.wikipedia.org/wiki/Variance)        \n',
  })
  .input(
    z.xor([
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(2)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetsVolatility = os
  .route({
    method: 'POST',
    path: '/assets/volatility',
    tags: ['Assets / Volatility'],
    summary: 'Volatility',
    description:
      'Compute the volatility (i.e., standard deviation) of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset variance(s)\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation)\n',
  })
  .input(
    z.xor([
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(2)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
