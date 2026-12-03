import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      z.object({
        ResourceName: z.string().max(2147483647),
        TagKeys: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('DeleteTags'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
