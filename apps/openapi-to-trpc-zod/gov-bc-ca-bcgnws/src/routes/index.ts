import { initTRPC } from '@trpc/server'
import { featureCategoriesRouter } from './feature-categories'
import { featureClassesRouter } from './feature-classes'
import { featureTypesRouter } from './feature-types'
import { featuresRouter } from './features'
import { nameAuthoritiesRouter } from './name-authorities'
import { namesRouter } from './names'

const t = initTRPC.create()

export const appRouter = t.router({
  featureCategories: featureCategoriesRouter,
  featureClasses: featureClassesRouter,
  featureTypes: featureTypesRouter,
  features: featuresRouter,
  nameAuthorities: nameAuthoritiesRouter,
  names: namesRouter,
})
