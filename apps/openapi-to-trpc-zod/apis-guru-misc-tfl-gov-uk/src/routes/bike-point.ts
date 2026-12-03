import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

const t = initTRPC.create()

export const BikePointRouter = t.router({
  getBikePoint: t.procedure.output(z.array(TflApiPresentationEntitiesPlaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBikePointSearch: t.procedure
    .input(z.object({ query: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TflApiPresentationEntitiesPlaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
