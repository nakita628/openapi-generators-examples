import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1EmojiAutoEmojify = os.getV1EmojiAutoEmojify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmojiSuggestions = os.getV1EmojiSuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ImagesAnimate = os.getV1ImagesAnimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ImagesLogo = os.getV1ImagesLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ImagesQuote = os.getV1ImagesQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LinkCta = os.getV1LinkCta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LinkShortLink = os.getV1LinkShortLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SearchTrending = os.getV1SearchTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StatsAutoHashtag = os.getV1StatsAutoHashtag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StatsHashtagSuggestions = os.getV1StatsHashtagSuggestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1StatsHistoryHashtag = os.getV1StatsHistoryHashtag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StatsMultipleHashtags = os.getV1StatsMultipleHashtags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
