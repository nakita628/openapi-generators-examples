import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPortfolioAnalysisAlpha = os.postPortfolioAnalysisAlpha.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisBeta = os.postPortfolioAnalysisBeta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisConditionalValueAtRisk =
  os.postPortfolioAnalysisConditionalValueAtRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisContributionsReturn =
  os.postPortfolioAnalysisContributionsReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisContributionsRisk =
  os.postPortfolioAnalysisContributionsRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisCorrelationSpectrum =
  os.postPortfolioAnalysisCorrelationSpectrum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisDiversificationRatio =
  os.postPortfolioAnalysisDiversificationRatio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisDrawdowns = os.postPortfolioAnalysisDrawdowns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisEffectiveNumberOfBets =
  os.postPortfolioAnalysisEffectiveNumberOfBets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisFactorsExposures =
  os.postPortfolioAnalysisFactorsExposures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisMeanVarianceEfficientFrontier =
  os.postPortfolioAnalysisMeanVarianceEfficientFrontier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier =
  os.postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisReturn = os.postPortfolioAnalysisReturn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisReturnsAverage = os.postPortfolioAnalysisReturnsAverage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisSharpeRatio = os.postPortfolioAnalysisSharpeRatio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisSharpeRatioBiasAdjusted =
  os.postPortfolioAnalysisSharpeRatioBiasAdjusted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisSharpeRatioConfidenceInterval =
  os.postPortfolioAnalysisSharpeRatioConfidenceInterval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisSharpeRatioProbabilistic =
  os.postPortfolioAnalysisSharpeRatioProbabilistic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength =
  os.postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPortfolioAnalysisTrackingError = os.postPortfolioAnalysisTrackingError.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisUlcerIndex = os.postPortfolioAnalysisUlcerIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisUlcerPerformanceIndex =
  os.postPortfolioAnalysisUlcerPerformanceIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAnalysisValueAtRisk = os.postPortfolioAnalysisValueAtRisk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioAnalysisVolatility = os.postPortfolioAnalysisVolatility.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioConstructionInvestable = os.postPortfolioConstructionInvestable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioConstructionMimicking = os.postPortfolioConstructionMimicking.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioConstructionRandom = os.postPortfolioConstructionRandom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioOptimizationEqualRiskContributions =
  os.postPortfolioOptimizationEqualRiskContributions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationEqualSharpeRatioContributions =
  os.postPortfolioOptimizationEqualSharpeRatioContributions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationEqualVolatilityWeighted =
  os.postPortfolioOptimizationEqualVolatilityWeighted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationEqualWeighted =
  os.postPortfolioOptimizationEqualWeighted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationHierarchicalRiskParity =
  os.postPortfolioOptimizationHierarchicalRiskParity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationHierarchicalRiskParityClusteringBased =
  os.postPortfolioOptimizationHierarchicalRiskParityClusteringBased.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationInverseVarianceWeighted =
  os.postPortfolioOptimizationInverseVarianceWeighted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationInverseVolatilityWeighted =
  os.postPortfolioOptimizationInverseVolatilityWeighted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMarketCapitalizationWeighted =
  os.postPortfolioOptimizationMarketCapitalizationWeighted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumDecorrelation =
  os.postPortfolioOptimizationMaximumDecorrelation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumReturn =
  os.postPortfolioOptimizationMaximumReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumReturnDiversified =
  os.postPortfolioOptimizationMaximumReturnDiversified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumReturnSubsetResamplingBased =
  os.postPortfolioOptimizationMaximumReturnSubsetResamplingBased.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumSharpeRatio =
  os.postPortfolioOptimizationMaximumSharpeRatio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumSharpeRatioDiversified =
  os.postPortfolioOptimizationMaximumSharpeRatioDiversified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased =
  os.postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPortfolioOptimizationMaximumUlcerPerformanceIndex =
  os.postPortfolioOptimizationMaximumUlcerPerformanceIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMeanVarianceEfficient =
  os.postPortfolioOptimizationMeanVarianceEfficient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMeanVarianceEfficientDiversified =
  os.postPortfolioOptimizationMeanVarianceEfficientDiversified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased =
  os.postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPortfolioOptimizationMinimumCorrelation =
  os.postPortfolioOptimizationMinimumCorrelation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMinimumUlcerIndex =
  os.postPortfolioOptimizationMinimumUlcerIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMinimumVariance =
  os.postPortfolioOptimizationMinimumVariance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMinimumVarianceDiversified =
  os.postPortfolioOptimizationMinimumVarianceDiversified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBased =
  os.postPortfolioOptimizationMinimumVarianceSubsetResamplingBased.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioOptimizationMostDiversified =
  os.postPortfolioOptimizationMostDiversified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioSimulationRebalancingDriftWeight =
  os.postPortfolioSimulationRebalancingDriftWeight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioSimulationRebalancingFixedWeight =
  os.postPortfolioSimulationRebalancingFixedWeight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioSimulationRebalancingRandomWeight =
  os.postPortfolioSimulationRebalancingRandomWeight.handler(async ({ input }) => { throw new Error('Not implemented') })
