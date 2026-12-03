import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EndpointGetAutocompletesSchema } from '../components'

const t = initTRPC.create()

export const autocompletesRouter = t.router({
  getAutocompletes: t.procedure
    .input(v.partial(v.object({ query: v.string() })))
    .output(EndpointGetAutocompletesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
