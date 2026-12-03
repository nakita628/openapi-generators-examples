import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetStickerSetThumb = os
  .route({
    method: 'POST',
    path: '/setStickerSetThumb',
    description:
      'Use this method to set the thumbnail of a sticker set. Animated thumbnails can be set for animated sticker sets only. Returns *True* on success.',
  })
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
