import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EndpointGetAutocompletesSchema } from '../components'

const t = initTRPC.create()

export const autocompletesRouter = t.router({
  getAutocompletes: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .output(EndpointGetAutocompletesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
