import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
} from '../components'

const t = initTRPC.create()

export const buckslipsRouter = t.router({
  getBuckslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslips: t.procedure
    .input(Schema.toStandardSchemaV1(BuckslipEditableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuckslipsBuckslipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuckslipsBuckslipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })))
    .output(Schema.toStandardSchemaV1(BuckslipDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuckslipsBuckslipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buckslip_id: BuckslipIdSchema,
          description: Schema.optionalKey(BuckslipDescriptionSchema),
          auto_reorder: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allows for auto reordering' }),
          ),
          reorder_quantity: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(5000),
              Schema.isLessThanOrEqualTo(10000000),
            ).annotate({
              description:
                'The quantity of items to be reordered (only required when auto_reorder is true).',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuckslipsBuckslipIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buckslip_id: BuckslipIdSchema,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslipsBuckslipIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buckslip_id: BuckslipIdSchema,
          quantity: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5000),
            Schema.isLessThanOrEqualTo(10000000),
          ).annotate({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
