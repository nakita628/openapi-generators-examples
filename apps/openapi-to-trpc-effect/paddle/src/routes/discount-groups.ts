import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DiscountGroupCreateSchema,
  DiscountGroupSchema,
  MetaSchema,
  PaginatedMetaSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const discountGroupsRouter = t.router({
  getDiscountGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(DiscountGroupSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscountGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DiscountGroupCreateSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscountGroupsDiscountGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDiscountGroupsDiscountGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
          status: Schema.optionalKey(StatusSchema),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
