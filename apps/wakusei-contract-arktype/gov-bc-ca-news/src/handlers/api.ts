import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiFacebookPostsByUri = os.getApiFacebookPostsByUri.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHome = os.getApiHome.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMinistries = os.getApiMinistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMinistriesKey = os.getApiMinistriesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMinistriesKeyMinister = os.getApiMinistriesKeyMinister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNewsletters = os.getApiNewsletters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNewslettersImagesGuid = os.getApiNewslettersImagesGuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNewslettersNewsletterKey = os.getApiNewslettersNewsletterKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNewslettersNewsletterKeyEditionsEditionKey =
  os.getApiNewslettersNewsletterKeyEditionsEditionKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey =
  os.getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiPosts = os.getApiPosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPostsKeysIndexKindIndexKey = os.getApiPostsKeysIndexKindIndexKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPostsKeysReference = os.getApiPostsKeysReference.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPostsLatestIndexKindIndexKey = os.getApiPostsLatestIndexKindIndexKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPostsLatestMediaUriMediaType = os.getApiPostsLatestMediaUriMediaType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPostsKey = os.getApiPostsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiResourceLinks = os.getApiResourceLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSectors = os.getApiSectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSectorsKey = os.getApiSectorsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServices = os.getApiServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServicesKey = os.getApiServicesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSlides = os.getApiSlides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSlidesId = os.getApiSlidesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTags = os.getApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTagsKey = os.getApiTagsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiThemes = os.getApiThemes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiThemesKey = os.getApiThemesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
