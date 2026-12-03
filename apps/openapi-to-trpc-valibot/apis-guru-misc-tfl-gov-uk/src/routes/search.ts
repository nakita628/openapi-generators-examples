import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearch: t.procedure
    .input(v.object({ query: v.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchBusSchedules: t.procedure
    .input(v.object({ query: v.string() }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSearchProviders: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSorts: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
