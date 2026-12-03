import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionStartInstancesRouter = t.router({
  getActionStartInstances: t.procedure
    .input(
      v.object({
        InstanceId: v.array(v.intersect([InstanceIdSchema, v.any()])),
        AdditionalInfo: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('StartInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartInstances: t.procedure
    .input(v.object({ Action: v.literal('StartInstances'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
