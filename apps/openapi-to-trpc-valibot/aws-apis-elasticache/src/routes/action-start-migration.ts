import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerNodeEndpointSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMigrationRouter = t.router({
  getActionStartMigration: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        CustomerNodeEndpointList: v.array(CustomerNodeEndpointSchema),
        Action: v.literal('StartMigration'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMigration: t.procedure
    .input(v.object({ Action: v.literal('StartMigration'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
