import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

const t = initTRPC.create()

export const BikePointRouter = t.router({
  getBikePoint: t.procedure.output(v.array(TflApiPresentationEntitiesPlaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBikePointSearch: t.procedure
    .input(v.object({ query: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TflApiPresentationEntitiesPlaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
