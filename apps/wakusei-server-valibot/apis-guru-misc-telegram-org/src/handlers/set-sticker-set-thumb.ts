import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSetStickerSetThumb = os
  .route({
    method: 'POST',
    path: '/setStickerSetThumb',
    description:
      'Use this method to set the thumbnail of a sticker set. Animated thumbnails can be set for animated sticker sets only. Returns *True* on success.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
