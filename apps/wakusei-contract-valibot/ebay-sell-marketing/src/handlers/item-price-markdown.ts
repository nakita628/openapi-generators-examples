import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postItemPriceMarkdown = os.postItemPriceMarkdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemPriceMarkdownPromotionId = os.getItemPriceMarkdownPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putItemPriceMarkdownPromotionId = os.putItemPriceMarkdownPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteItemPriceMarkdownPromotionId = os.deleteItemPriceMarkdownPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
