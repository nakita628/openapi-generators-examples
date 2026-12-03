import { initTRPC } from '@trpc/server'
import { realtimeContactAnalysisRouter } from './realtime-contact-analysis'

const t = initTRPC.create()

export const appRouter = t.router({ realtimeContactAnalysis: realtimeContactAnalysisRouter })
