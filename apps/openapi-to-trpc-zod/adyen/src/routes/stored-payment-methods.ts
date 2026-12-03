import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

const t = initTRPC.create()

export const storedPaymentMethodsRouter = t.router({
  getStoredPaymentMethods: t.procedure
    .input(
      z.object({
        shopperReference: z.string().exactOptional(),
        merchantAccount: z.string().exactOptional(),
      }),
    )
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
      z.object({
        storedPaymentMethodId: z.string(),
        shopperReference: z.string(),
        merchantAccount: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
