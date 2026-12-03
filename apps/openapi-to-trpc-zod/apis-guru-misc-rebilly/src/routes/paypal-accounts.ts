import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayPalAccountSchema } from '../components'

const t = initTRPC.create()

export const paypalAccountsRouter = t.router({
  getPaypalAccounts: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(PayPalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaypalAccounts: t.procedure
    .input(PayPalAccountSchema)
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaypalAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(PayPalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaypalAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: PayPalAccountSchema,
      }),
    )
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaypalAccountsIdDeactivation: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
