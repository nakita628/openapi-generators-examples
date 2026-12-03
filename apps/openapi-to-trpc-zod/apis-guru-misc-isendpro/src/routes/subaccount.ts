import { initTRPC, TRPCError } from '@trpc/server'
import {
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subaccountRouter = t.router({
  putSubaccount: t.procedure
    .input(SubaccountRequestSchema)
    .output(SubaccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccount: t.procedure
    .input(SubaccountAddRequestSchema)
    .output(SubaccountAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
