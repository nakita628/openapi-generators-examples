import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDefineAnalysisScheme = os.getActionDefineAnalysisScheme.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDefineAnalysisScheme = os.postActionDefineAnalysisScheme.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
