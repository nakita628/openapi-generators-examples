import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStemmingDictionaries = os.getStemmingDictionaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStemmingDictionariesDictionaryId = os.getStemmingDictionariesDictionaryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStemmingDictionariesImport = os.postStemmingDictionariesImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
