import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAddStickerToSet = os
  .route({
    method: 'POST',
    path: '/addStickerToSet',
    description:
      'Use this method to add a new sticker to a set created by the bot. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Animated stickers can be added to animated sticker sets and only to them. Animated sticker sets can have up to 50 stickers. Static sticker sets can have up to 120 stickers. Returns *True* on success.',
  })
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
