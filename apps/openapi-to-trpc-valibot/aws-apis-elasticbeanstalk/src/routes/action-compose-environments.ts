import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionComposeEnvironmentsRouter = t.router({
  getActionComposeEnvironments: t.procedure
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        VersionLabels: v.optional(v.array(VersionLabelSchema)),
        Action: v.literal('ComposeEnvironments'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionComposeEnvironments: t.procedure
    .input(v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
