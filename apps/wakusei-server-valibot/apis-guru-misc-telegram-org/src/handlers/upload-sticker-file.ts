import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileSchema } from '../components'

export const postUploadStickerFile = os
  .route({
    method: 'POST',
    path: '/uploadStickerFile',
    description:
      'Use this method to upload a .PNG file with a sticker for later use in *createNewStickerSet* and *addStickerToSet* methods (can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api/#file) on success.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
