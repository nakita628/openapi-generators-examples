import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteStickerFromSet = os
  .route({
    method: 'POST',
    path: '/deleteStickerFromSet',
    description:
      'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
  })
  .input(v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }))
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
