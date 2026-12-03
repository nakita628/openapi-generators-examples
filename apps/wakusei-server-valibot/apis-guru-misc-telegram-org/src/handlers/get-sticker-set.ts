import { os } from '@orpc/server'
import * as v from 'valibot'
import { StickerSetSchema } from '../components'

export const postGetStickerSet = os
  .route({
    method: 'POST',
    path: '/getStickerSet',
    description:
      'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
  })
  .input(v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }))
  .output(v.object({ ok: v.optional(v.boolean(), true), result: StickerSetSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
