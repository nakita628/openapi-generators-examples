import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapitalGrantInfoSchema, CapitalGrantSchema, CapitalGrantsSchema } from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(z.object({ counterpartyAccountHolderId: z.string().exactOptional() }))
    .output(CapitalGrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(CapitalGrantInfoSchema)
    .output(CapitalGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CapitalGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
