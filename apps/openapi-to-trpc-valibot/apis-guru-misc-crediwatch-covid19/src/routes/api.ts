import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusCall: t.procedure
    .input(v.object({ query: v.string() }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusSku: t.procedure
    .input(v.object({ query: v.string() }))
    .output(StatusCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyName: t.procedure
    .input(
      v.object({ query: v.string(), state: v.optional(v.string()), city: v.optional(v.string()) }),
    )
    .output(VerifyNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifyPhone: t.procedure
    .input(v.object({ query: v.string(), locking_period: v.optional(v.any(), 24) }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VerifySku: t.procedure
    .input(v.object({ query: v.string(), locking_period: v.optional(v.any(), 24) }))
    .output(VerifyPhoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
