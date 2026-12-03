import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const suppressionsRouter = t.router({
  getSuppressions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.optionalKey(Schema.Literals(['bounce', 'complaint', 'manual'])),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSuppressionsResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSuppressionOptionsSchema))
    .output(Schema.toStandardSchemaV1(CreateSuppressionResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchAdd: t.procedure
    .input(Schema.toStandardSchemaV1(BatchAddSuppressionsOptionsSchema))
    .output(Schema.toStandardSchemaV1(BatchAddSuppressionsResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchRemove: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRemoveSuppressionsOptionsSchema))
    .output(Schema.toStandardSchemaV1(BatchRemoveSuppressionsResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionsSuppression: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSuppressionResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionsSuppression: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveSuppressionResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
