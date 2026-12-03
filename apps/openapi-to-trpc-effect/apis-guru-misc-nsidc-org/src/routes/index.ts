import { initTRPC } from '@trpc/server'
import { FacetsRouter } from './facets'
import { OpenSearchRouter } from './open-search'
import { OpenSearchDescriptionRouter } from './open-search-description'
import { suggestRouter } from './suggest'

const t = initTRPC.create()

export const appRouter = t.router({
  Facets: FacetsRouter,
  OpenSearch: OpenSearchRouter,
  OpenSearchDescription: OpenSearchDescriptionRouter,
  suggest: suggestRouter,
})
