import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        ResourceARN: z
          .string()
          .min(1)
          .max(1011)
          .meta({
            description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
          }),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
