import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const couponsRouter = t.router({
  postCoupons: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('The id of the coupon collection for which the coupons will be created'),
          v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
        ),
        coupons: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Name of the coupon'),
              v.metadata({ examples: ['Uf12AF'] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(10000),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
