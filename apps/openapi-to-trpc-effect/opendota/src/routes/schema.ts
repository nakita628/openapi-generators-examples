import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SchemaResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
