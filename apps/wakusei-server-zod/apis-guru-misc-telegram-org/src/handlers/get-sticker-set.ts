import { os } from '@orpc/server'
import * as z from 'zod'
import { StickerSetSchema } from '../components'

export const postGetStickerSet = os
  .route({
    method: 'POST',
    path: '/getStickerSet',
    description:
      'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
  })
  .input(z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }))
  .output(z.object({ ok: z.boolean().default(true), result: StickerSetSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
