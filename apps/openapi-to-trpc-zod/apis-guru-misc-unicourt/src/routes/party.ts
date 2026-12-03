import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PartyAttorneyAssociationsSchema, PartySchema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getPartyPartyId: t.procedure
    .input(z.object({ partyId: z.string().length(18) }))
    .output(PartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartyPartyIdAssociatedAttorneys: t.procedure
    .input(z.object({ partyId: z.string().length(18), pageNumber: z.int().exactOptional() }))
    .output(PartyAttorneyAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
