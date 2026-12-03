import { initTRPC } from '@trpc/server'
import { adaptersRouter } from './adapters'
import { toolsRouter } from './tools'
import { mcpRouter } from './mcp'

const t = initTRPC.create()

export const appRouter = t.router({ adapters: adaptersRouter, tools: toolsRouter, mcp: mcpRouter })
