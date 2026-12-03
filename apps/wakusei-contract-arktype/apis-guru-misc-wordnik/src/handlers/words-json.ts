import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWordsJsonRandomWord = os.getWordsJsonRandomWord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordsJsonRandomWords = os.getWordsJsonRandomWords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordsJsonReverseDictionary = os.getWordsJsonReverseDictionary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWordsJsonSearchQuery = os.getWordsJsonSearchQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWordsJsonWordOfTheDay = os.getWordsJsonWordOfTheDay.handler(async ({ input }) => { throw new Error('Not implemented') })
