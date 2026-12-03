import { initTRPC } from '@trpc/server'
import { apiRegistryRouter } from './api-registry'
import { apiSpecificationRouter } from './api-specification'
import { applyRouter } from './apply'
import { categoriesRouter } from './categories'
import { changelogsRouter } from './changelogs'
import { custompagesRouter } from './custompages'
import { docsRouter } from './docs'
import { rootRouter } from './root'
import { schemaRouter } from './schema'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  apiRegistry: apiRegistryRouter,
  apiSpecification: apiSpecificationRouter,
  apply: applyRouter,
  categories: categoriesRouter,
  changelogs: changelogsRouter,
  custompages: custompagesRouter,
  docs: docsRouter,
  root: rootRouter,
  schema: schemaRouter,
  version: versionRouter,
})
