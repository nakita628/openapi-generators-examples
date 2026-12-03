import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFleetsRouter = t.router({
  getActionDeleteFleets: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FleetId: v.array(FleetIdSchema),
        TerminateInstances: v.boolean(),
        Action: v.literal('DeleteFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFleets: t.procedure
    .input(v.object({ Action: v.literal('DeleteFleets'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
