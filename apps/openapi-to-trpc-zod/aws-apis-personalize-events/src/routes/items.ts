import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  postItems: t.procedure
    .input(
      z.object({
        datasetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .max(256)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
          }),
        items: z.array(ItemSchema).min(1).max(10).meta({ description: 'A list of item data.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
