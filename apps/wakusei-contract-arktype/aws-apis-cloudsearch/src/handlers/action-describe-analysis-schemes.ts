import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAnalysisSchemes = os.getActionDescribeAnalysisSchemes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAnalysisSchemes = os.postActionDescribeAnalysisSchemes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
