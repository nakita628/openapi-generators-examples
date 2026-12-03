import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyzer = os.getAnalyzer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnalyzer = os.putAnalyzer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyzerAnalyzerNameArchiveRule = os.getAnalyzerAnalyzerNameArchiveRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnalyzerAnalyzerNameArchiveRule = os.putAnalyzerAnalyzerNameArchiveRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyzerAnalyzerName = os.getAnalyzerAnalyzerName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnalyzerAnalyzerName = os.deleteAnalyzerAnalyzerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyzerAnalyzerNameArchiveRuleRuleName =
  os.getAnalyzerAnalyzerNameArchiveRuleRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnalyzerAnalyzerNameArchiveRuleRuleName =
  os.putAnalyzerAnalyzerNameArchiveRuleRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnalyzerAnalyzerNameArchiveRuleRuleName =
  os.deleteAnalyzerAnalyzerNameArchiveRuleRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
