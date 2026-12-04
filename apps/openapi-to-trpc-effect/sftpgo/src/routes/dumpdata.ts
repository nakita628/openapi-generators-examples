import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSchema, BackupDataSchema, DumpDataScopesSchema } from '../components'

const t = initTRPC.create()

export const dumpdataRouter = t.router({
  getDumpdata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'output-file': Schema.optionalKey(Schema.String),
          'output-data': Schema.optionalKey(Schema.Literals([0, 1])),
          indent: Schema.optionalKey(Schema.Literals([0, 1])),
          scopes: Schema.optionalKey(Schema.Array(DumpDataScopesSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([ApiResponseSchema, BackupDataSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
