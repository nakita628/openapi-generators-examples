import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerNodeEndpointSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMigrationRouter = t.router({
  getActionStartMigration: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        CustomerNodeEndpointList: z.array(CustomerNodeEndpointSchema),
        Action: z.literal('StartMigration'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMigration: t.procedure
    .input(z.object({ Action: z.literal('StartMigration'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
