import { os } from '@orpc/server'
import * as z from 'zod'

export const postDeleteStickerFromSet = os
  .route({
    method: 'POST',
    path: '/deleteStickerFromSet',
    description:
      'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
  })
  .input(z.object({ sticker: z.string().meta({ description: 'File identifier of the sticker' }) }))
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
