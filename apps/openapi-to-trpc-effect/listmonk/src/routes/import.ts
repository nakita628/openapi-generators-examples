import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportStatusSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  getImportSubscribers: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportSubscribers: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportSubscribers: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportSubscribersLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
