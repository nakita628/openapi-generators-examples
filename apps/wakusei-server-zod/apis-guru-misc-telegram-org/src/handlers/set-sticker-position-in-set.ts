import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetStickerPositionInSet = os
  .route({
    method: 'POST',
    path: '/setStickerPositionInSet',
    description:
      'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
  })
  .input(
    z.object({
      position: z.int().meta({ description: 'New sticker position in the set, zero-based' }),
      sticker: z.string().meta({ description: 'File identifier of the sticker' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
