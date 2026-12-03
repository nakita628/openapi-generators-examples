import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const couponsRouter = t.router({
  postCoupons: t.procedure
    .input(
      z.object({
        collectionId: z
          .uuidv4()
          .meta({
            description: 'The id of the coupon collection for which the coupons will be created',
            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
          }),
        coupons: z
          .array(z.string().meta({ description: 'Name of the coupon', examples: ['Uf12AF'] }))
          .min(1)
          .max(10000)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
