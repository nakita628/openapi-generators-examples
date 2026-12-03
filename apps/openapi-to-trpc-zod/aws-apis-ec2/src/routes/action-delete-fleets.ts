import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFleetsRouter = t.router({
  getActionDeleteFleets: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FleetId: z.array(FleetIdSchema),
        TerminateInstances: z.boolean(),
        Action: z.literal('DeleteFleets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFleets: t.procedure
    .input(z.object({ Action: z.literal('DeleteFleets'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
