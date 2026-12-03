import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsSchemaChanges: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SchemaChangeStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ snapshot_path: Schema.String })))
    .output(Schema.toStandardSchemaV1(SuccessStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsVote: t.procedure
    .output(Schema.toStandardSchemaV1(SuccessStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsCacheClear: t.procedure
    .output(Schema.toStandardSchemaV1(SuccessStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsDbCompact: t.procedure
    .output(Schema.toStandardSchemaV1(SuccessStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
