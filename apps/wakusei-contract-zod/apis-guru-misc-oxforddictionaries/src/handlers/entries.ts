import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntriesSourceLanguageWordIdSentences =
  os.getEntriesSourceLanguageWordIdSentences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntriesSourceLangWordId = os.getEntriesSourceLangWordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntriesSourceLangWordIdAntonyms = os.getEntriesSourceLangWordIdAntonyms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntriesSourceLangWordIdRegionsRegion =
  os.getEntriesSourceLangWordIdRegionsRegion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntriesSourceLangWordIdSynonyms = os.getEntriesSourceLangWordIdSynonyms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntriesSourceLangWordIdSynonymsAntonyms =
  os.getEntriesSourceLangWordIdSynonymsAntonyms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntriesSourceLangWordIdFilters = os.getEntriesSourceLangWordIdFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage =
  os.getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
