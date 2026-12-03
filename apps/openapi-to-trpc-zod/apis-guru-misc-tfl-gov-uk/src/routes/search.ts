import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearch: t.procedure
    .input(z.object({ query: z.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchBusSchedules: t.procedure
    .input(z.object({ query: z.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSearchProviders: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSorts: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
