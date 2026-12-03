import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasMigrationStatusRouter = t.router({
  getDbaasMigrationStatusName: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
