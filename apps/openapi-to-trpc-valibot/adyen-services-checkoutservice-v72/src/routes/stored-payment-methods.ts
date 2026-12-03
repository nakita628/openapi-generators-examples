import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

const t = initTRPC.create()

export const storedPaymentMethodsRouter = t.router({
  getStoredPaymentMethods: t.procedure
    .input(v.partial(v.object({ shopperReference: v.string(), merchantAccount: v.string() })))
    .output(ListStoredPaymentMethodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoredPaymentMethods: t.procedure
    .input(StoredPaymentMethodRequestSchema)
    .output(StoredPaymentMethodResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoredPaymentMethodsStoredPaymentMethodId: t.procedure
    .input(
      v.object({
        storedPaymentMethodId: v.string(),
        shopperReference: v.string(),
        merchantAccount: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
