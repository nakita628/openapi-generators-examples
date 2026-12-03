import { initTRPC } from '@trpc/server'
import { refreshRouter } from './refresh'
import { entitiesRouter } from './entities'
import { entityFacetsRouter } from './entity-facets'
import { locationsRouter } from './locations'
import { analyzeLocationRouter } from './analyze-location'
import { validateEntityRouter } from './validate-entity'

const t = initTRPC.create()

export const appRouter = t.router({
  refresh: refreshRouter,
  entities: entitiesRouter,
  entityFacets: entityFacetsRouter,
  locations: locationsRouter,
  analyzeLocation: analyzeLocationRouter,
  validateEntity: validateEntityRouter,
})
