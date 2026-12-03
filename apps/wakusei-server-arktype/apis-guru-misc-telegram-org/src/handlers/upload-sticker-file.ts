import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

export const postUploadStickerFile = os
  .route({
    method: 'POST',
    path: '/uploadStickerFile',
    description:
      'Use this method to upload a .PNG file with a sticker for later use in *createNewStickerSet* and *addStickerToSet* methods (can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api/#file) on success.',
  })
  .output(type({ ok: 'boolean', result: FileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
