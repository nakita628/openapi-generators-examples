import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const identifierRouter = t.router({
  getIdentifierMapperSourceTarget: t.procedure
    .input(v.object({ source: v.string(), target: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentifierPrefixes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesContractUri: t.procedure.input(v.object({ uri: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesExpandId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
