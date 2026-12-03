import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CapitalGrantInfoSchema, CapitalGrantSchema, CapitalGrantsSchema } from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(v.partial(v.object({ counterpartyAccountHolderId: v.string() })))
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
    .input(v.object({ id: v.string() }))
    .output(CapitalGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
