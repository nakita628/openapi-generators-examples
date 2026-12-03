import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ItemSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  postItems: t.procedure
    .input(
      v.object({
        datasetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
          v.description(
            'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
          ),
        ),
        items: v.pipe(
          v.pipe(v.array(ItemSchema), v.minLength(1), v.maxLength(10)),
          v.description('A list of item data.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
