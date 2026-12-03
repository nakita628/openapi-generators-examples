import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const SchemasRouter = t.router({
  getSchemas: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasDtoDataType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DtoDataType: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
