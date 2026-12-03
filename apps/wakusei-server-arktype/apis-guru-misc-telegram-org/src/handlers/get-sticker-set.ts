import { os } from '@orpc/server'
import { type } from 'arktype'
import { StickerSetSchema } from '../components'

export const postGetStickerSet = os
  .route({
    method: 'POST',
    path: '/getStickerSet',
    description:
      'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
  })
  .input(type({ name: type('string').describe('Name of the sticker set') }))
  .output(type({ ok: 'boolean', result: StickerSetSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
