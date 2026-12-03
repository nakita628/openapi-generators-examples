import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPortfolio = os.postPortfolio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioAbc = os.postPortfolioAbc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioFileToPortfolio = os.postPortfolioFileToPortfolio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortfolioForecastPerformanceRewind =
  os.postPortfolioForecastPerformanceRewind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortfolioXyz = os.postPortfolioXyz.handler(async ({ input }) => { throw new Error('Not implemented') })
