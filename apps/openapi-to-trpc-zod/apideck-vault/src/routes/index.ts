import { initTRPC } from '@trpc/server'
import { vaultRouter } from './vault'

const t = initTRPC.create()

export const appRouter = t.router({ vault: vaultRouter })
