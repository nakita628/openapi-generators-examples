import { initTRPC } from '@trpc/server'
import { templatesRouter } from './templates'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({ templates: templatesRouter, workspaces: workspacesRouter })
