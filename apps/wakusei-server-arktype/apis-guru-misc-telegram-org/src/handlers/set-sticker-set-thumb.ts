import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSetStickerSetThumb = os
  .route({
    method: 'POST',
    path: '/setStickerSetThumb',
    description:
      'Use this method to set the thumbnail of a sticker set. Animated thumbnails can be set for animated sticker sets only. Returns *True* on success.',
  })
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
