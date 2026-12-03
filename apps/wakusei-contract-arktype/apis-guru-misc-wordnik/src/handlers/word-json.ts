import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWordJsonWordAudio = os.getWordJsonWordAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordJsonWordDefinitions = os.getWordJsonWordDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordEtymologies = os.getWordJsonWordEtymologies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordExamples = os.getWordJsonWordExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordJsonWordFrequency = os.getWordJsonWordFrequency.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordJsonWordHyphenation = os.getWordJsonWordHyphenation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordPhrases = os.getWordJsonWordPhrases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordJsonWordPronunciations = os.getWordJsonWordPronunciations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordRelatedWords = os.getWordJsonWordRelatedWords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordScrabbleScore = os.getWordJsonWordScrabbleScore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordJsonWordTopExample = os.getWordJsonWordTopExample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
