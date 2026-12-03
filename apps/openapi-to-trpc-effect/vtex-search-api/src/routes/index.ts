import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { buscaautocompleteRouter } from './buscaautocomplete'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, buscaautocomplete: buscaautocompleteRouter })
