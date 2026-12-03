import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const individualRouter = t.router({
  getIndividualPedigreeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
