import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PartyAttorneyAssociationsSchema, PartySchema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getPartyPartyId: t.procedure
    .input(v.object({ partyId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(PartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartyPartyIdAssociatedAttorneys: t.procedure
    .input(
      v.object({
        partyId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PartyAttorneyAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
