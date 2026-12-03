import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSetStickerPositionInSet = os
  .route({
    method: 'POST',
    path: '/setStickerPositionInSet',
    description:
      'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
  })
  .input(
    v.object({
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('New sticker position in the set, zero-based'),
      ),
      sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
