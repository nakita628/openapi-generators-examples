import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AdjustmentActionQuerySchema,
  AdjustmentCreateSchema,
  AdjustmentCreditNotePdfSchema,
  AdjustmentSchema,
  AdjustmentStatusQuerySchema,
  DispositionSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const adjustmentsRouter = t.router({
  getAdjustments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.Array(AdjustmentActionQuerySchema)),
          customer_id: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          status: Schema.optionalKey(Schema.Array(AdjustmentStatusQuerySchema)),
          subscription_id: Schema.optionalKey(Schema.Array(Schema.String)),
          transaction_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(AdjustmentSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdjustments: t.procedure
    .input(Schema.toStandardSchemaV1(AdjustmentCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: AdjustmentSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdjustmentsAdjustmentIdCreditNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjustment_id: Schema.String,
          disposition: DispositionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('attachment')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
