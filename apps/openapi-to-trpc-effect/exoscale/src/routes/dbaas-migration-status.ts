import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasMigrationStatusRouter = t.router({
  getDbaasMigrationStatusName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasMigrationStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
