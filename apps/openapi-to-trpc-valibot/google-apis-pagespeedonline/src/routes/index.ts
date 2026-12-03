import { initTRPC } from '@trpc/server'
import { pagespeedonlineRouter } from './pagespeedonline'

const t = initTRPC.create()

export const appRouter = t.router({ pagespeedonline: pagespeedonlineRouter })
