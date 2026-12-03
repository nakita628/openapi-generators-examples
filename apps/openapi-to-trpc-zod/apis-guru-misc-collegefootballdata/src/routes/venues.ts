import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VenueSchema } from '../components'

const t = initTRPC.create()

export const venuesRouter = t.router({
  getVenues: t.procedure.output(z.array(VenueSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
