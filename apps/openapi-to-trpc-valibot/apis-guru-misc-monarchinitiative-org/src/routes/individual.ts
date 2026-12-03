import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const individualRouter = t.router({
  getIndividualPedigreeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
