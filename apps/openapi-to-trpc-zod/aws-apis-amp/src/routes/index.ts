import { initTRPC } from '@trpc/server'
import { workspacesRouter } from './workspaces'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ workspaces: workspacesRouter, tags: tagsRouter })
