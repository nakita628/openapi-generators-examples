import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusCall: t.procedure
    .input(z.object({ query: z.string() }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusSku: t.procedure
    .input(z.object({ query: z.string() }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyName: t.procedure
    .input(
      z.object({
        query: z.string(),
        state: z.string().exactOptional(),
        city: z.string().exactOptional(),
      }),
    )
    .output(VerifyNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyPhone: t.procedure
    .input(z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifySku: t.procedure
    .input(z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
