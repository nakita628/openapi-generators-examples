import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatsFrequencyNgramsSourceLangCorpusNgramSize =
  os.getStatsFrequencyNgramsSourceLangCorpusNgramSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsFrequencyWordSourceLang = os.getStatsFrequencyWordSourceLang.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatsFrequencyWordsSourceLang = os.getStatsFrequencyWordsSourceLang.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
