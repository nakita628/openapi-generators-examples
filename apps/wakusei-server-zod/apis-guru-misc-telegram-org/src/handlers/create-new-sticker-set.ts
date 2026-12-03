import { os } from '@orpc/server'
import * as z from 'zod'

export const postCreateNewStickerSet = os
  .route({
    method: 'POST',
    path: '/createNewStickerSet',
    description:
      'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Returns *True* on success.',
  })
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
