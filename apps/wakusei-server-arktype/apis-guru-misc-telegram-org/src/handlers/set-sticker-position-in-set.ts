import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSetStickerPositionInSet = os
  .route({
    method: 'POST',
    path: '/setStickerPositionInSet',
    description:
      'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
  })
  .input(
    type({
      position: type('number.integer').describe('New sticker position in the set, zero-based'),
      sticker: type('string').describe('File identifier of the sticker'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
