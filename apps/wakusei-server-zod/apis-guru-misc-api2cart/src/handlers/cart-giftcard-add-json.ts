import { os } from '@orpc/server'
import * as z from 'zod'

export const postCartGiftcardAddJson = os
  .route({
    method: 'POST',
    path: '/cart.giftcard.add.json',
    tags: ['cart'],
    description: 'Create new gift card',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      amount: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      code: z.string().exactOptional(),
      owner_email: z.string().exactOptional(),
      recipient_email: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({ code: z.string().exactOptional(), id: z.string().exactOptional() })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
