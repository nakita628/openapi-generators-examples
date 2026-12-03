import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const identifierRouter = t.router({
  getIdentifierMapperSourceTarget: t.procedure
    .input(z.object({ source: z.string(), target: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentifierPrefixes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesContractUri: t.procedure.input(z.object({ uri: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesExpandId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
