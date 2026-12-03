import { initTRPC } from '@trpc/server'
import { catalogsRouter } from './catalogs'
import { principalsRouter } from './principals'
import { principalRolesRouter } from './principal-roles'

const t = initTRPC.create()

export const appRouter = t.router({
  catalogs: catalogsRouter,
  principals: principalsRouter,
  principalRoles: principalRolesRouter,
})
