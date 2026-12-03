import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCartGiftcardAddJson = os
  .route({
    method: 'POST',
    path: '/cart.giftcard.add.json',
    tags: ['cart'],
    description: 'Create new gift card',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      code: v.optional(v.string()),
      owner_email: v.optional(v.string()),
      recipient_email: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ code: v.string(), id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
