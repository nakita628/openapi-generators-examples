import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasMigrationStatusRouter = t.router({
  getDbaasMigrationStatusName: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
