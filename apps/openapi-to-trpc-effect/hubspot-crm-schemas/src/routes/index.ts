import { initTRPC } from '@trpc/server'
import { crmObjectSchemasRouter } from './crm-object-schemas'

const t = initTRPC.create()

export const appRouter = t.router({ crmObjectSchemas: crmObjectSchemasRouter })
