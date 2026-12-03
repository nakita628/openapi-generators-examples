import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const couponsRouter = t.router({
  postCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isUUID(4)).annotate({
            description: 'The id of the coupon collection for which the coupons will be created',
            jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
          coupons: Schema.Array(
            Schema.String.annotate({
              description: 'Name of the coupon',
              jsonSchemaExamples: ['Uf12AF'],
            }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(10000), Schema.isUnique()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
