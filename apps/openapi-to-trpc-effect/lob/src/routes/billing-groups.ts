import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroupsBgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bg_id: BgIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupsBgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bg_id: BgIdSchema,
          description: Schema.optionalKey(BgDescriptionSchema),
          name: Schema.optionalKey(NameSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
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
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          date_created: Schema.optionalKey(DateFilterSchema),
          date_modified: Schema.optionalKey(DateFilterSchema),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              date_modified: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure
    .input(Schema.toStandardSchemaV1(BillingGroupEditableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
