import { initTRPC } from '@trpc/server'
import { vcsV1VCSServiceRouter } from './vcs-v1-vcs-service'

const t = initTRPC.create()

export const appRouter = t.router({ vcsV1VCSService: vcsV1VCSServiceRouter })
