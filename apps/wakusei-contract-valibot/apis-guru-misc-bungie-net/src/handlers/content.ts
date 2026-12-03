import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContentGetContentByIdIdLocale = os.getContentGetContentByIdIdLocale.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContentGetContentByTagAndTypeTagTypeLocale =
  os.getContentGetContentByTagAndTypeTagTypeLocale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentGetContentTypeType = os.getContentGetContentTypeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContentRssNewsArticlesPageToken = os.getContentRssNewsArticlesPageToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContentSearchLocale = os.getContentSearchLocale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentSearchContentByTagAndTypeTagTypeLocale =
  os.getContentSearchContentByTagAndTypeTagTypeLocale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentSearchHelpArticlesSearchtextSize =
  os.getContentSearchHelpArticlesSearchtextSize.handler(async ({ input }) => { throw new Error('Not implemented') })
