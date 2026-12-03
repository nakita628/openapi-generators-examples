import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnvironmentSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure.output(Schema.toStandardSchemaV1(EnvironmentSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLinesLineServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ line: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
