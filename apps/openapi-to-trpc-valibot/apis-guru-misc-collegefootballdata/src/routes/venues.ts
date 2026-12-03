import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VenueSchema } from '../components'

const t = initTRPC.create()

export const venuesRouter = t.router({
  getVenues: t.procedure.output(v.array(VenueSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
