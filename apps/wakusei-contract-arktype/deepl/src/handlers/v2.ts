import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2AdminAnalytics = os.getV2AdminAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AdminAnalyticsCustomTags = os.getV2AdminAnalyticsCustomTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AdminDeveloperKeys = os.getV2AdminDeveloperKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2AdminDeveloperKeys = os.postV2AdminDeveloperKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2AdminDeveloperKeysDeactivate = os.putV2AdminDeveloperKeysDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2AdminDeveloperKeysLabel = os.putV2AdminDeveloperKeysLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2AdminDeveloperKeysLimits = os.putV2AdminDeveloperKeysLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Translate = os.postV2Translate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Document = os.postV2Document.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DocumentDocumentId = os.postV2DocumentDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DocumentDocumentIdResult = os.postV2DocumentDocumentIdResult.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2GlossaryLanguagePairs = os.getV2GlossaryLanguagePairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Glossaries = os.getV2Glossaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Glossaries = os.postV2Glossaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2GlossariesGlossaryId = os.getV2GlossariesGlossaryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2GlossariesGlossaryId = os.deleteV2GlossariesGlossaryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2GlossariesGlossaryIdEntries = os.getV2GlossariesGlossaryIdEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WriteRephrase = os.postV2WriteRephrase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WriteCorrect = os.postV2WriteCorrect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Usage = os.getV2Usage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Languages = os.getV2Languages.handler(async ({ input }) => { throw new Error('Not implemented') })
