import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTagsRouter = t.router({
  getActionCreateTags: t.procedure
    .input(
      z.object({
        ResourceName: z.string().max(2147483647),
        Tags: z.array(z.intersection(TagSchema, z.any())),
        Action: z.literal('CreateTags'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTags: t.procedure
    .input(z.object({ Action: z.literal('CreateTags'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
