import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDeleteStickerFromSet = os
  .route({
    method: 'POST',
    path: '/deleteStickerFromSet',
    description:
      'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
  })
  .input(type({ sticker: type('string').describe('File identifier of the sticker') }))
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
