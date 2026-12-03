import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuote = os.getQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuote = os.postQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuote = os.putQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuote = os.deleteQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchQuote = os.patchQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteAuthorsPopular = os.getQuoteAuthorsPopular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteAuthorsSearch = os.getQuoteAuthorsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteCategoriesPopular = os.getQuoteCategoriesPopular.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuoteCategoriesSearch = os.getQuoteCategoriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteDislike = os.postQuoteDislike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuoteDislike = os.putQuoteDislike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuoteDislike = os.deleteQuoteDislike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteImage = os.getQuoteImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuoteImage = os.putQuoteImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuoteImage = os.deleteQuoteImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteImageBackground = os.postQuoteImageBackground.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuoteImageBackground = os.deleteQuoteImageBackground.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuoteImageBackgroundList = os.getQuoteImageBackgroundList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuoteImageBackgroundSearch = os.getQuoteImageBackgroundSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteImageBackgroundTagsAdd = os.postQuoteImageBackgroundTagsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteImageBackgroundTagsRemove = os.postQuoteImageBackgroundTagsRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteImageFont = os.postQuoteImageFont.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuoteImageFont = os.deleteQuoteImageFont.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteImageFontList = os.getQuoteImageFontList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteImageFontSearch = os.getQuoteImageFontSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteImageFontTagsAdd = os.postQuoteImageFontTagsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuoteImageFontTagsRemove = os.postQuoteImageFontTagsRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuoteImageSearch = os.getQuoteImageSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteLike = os.postQuoteLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuoteLike = os.putQuoteLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuoteLike = os.deleteQuoteLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteList = os.getQuoteList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteRandom = os.getQuoteRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuoteSearch = os.getQuoteSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteTagsAdd = os.postQuoteTagsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuoteTagsRemove = os.postQuoteTagsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
