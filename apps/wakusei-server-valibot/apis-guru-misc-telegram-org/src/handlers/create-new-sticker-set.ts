import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCreateNewStickerSet = os
  .route({
    method: 'POST',
    path: '/createNewStickerSet',
    description:
      'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Returns *True* on success.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
