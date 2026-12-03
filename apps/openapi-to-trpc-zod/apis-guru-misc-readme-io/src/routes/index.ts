import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { apiSpecificationRouter } from './api-specification'
import { categoriesRouter } from './categories'
import { changelogsRouter } from './changelogs'
import { custompagesRouter } from './custompages'
import { docsRouter } from './docs'
import { errorsRouter } from './errors'
import { swaggerRouter } from './swagger'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  apiSpecification: apiSpecificationRouter,
  categories: categoriesRouter,
  changelogs: changelogsRouter,
  custompages: custompagesRouter,
  docs: docsRouter,
  errors: errorsRouter,
  swagger: swaggerRouter,
  version: versionRouter,
})
