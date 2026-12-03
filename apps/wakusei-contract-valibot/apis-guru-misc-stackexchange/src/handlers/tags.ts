import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsModeratorOnly = os.getTagsModeratorOnly.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsRequired = os.getTagsRequired.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsSynonyms = os.getTagsSynonyms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagsFaq = os.getTagsTagsFaq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagsInfo = os.getTagsTagsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagsRelated = os.getTagsTagsRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagsSynonyms = os.getTagsTagsSynonyms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagsWikis = os.getTagsTagsWikis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagTopAnswerersPeriod = os.getTagsTagTopAnswerersPeriod.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTagsTagTopAskersPeriod = os.getTagsTagTopAskersPeriod.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
