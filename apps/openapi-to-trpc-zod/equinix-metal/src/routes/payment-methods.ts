import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  getPaymentMethodsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentMethodsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        billing_address: z.object({}).exactOptional(),
        cardholder_name: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        expiration_month: z.string().exactOptional(),
        expiration_year: z.int().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentMethodsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
