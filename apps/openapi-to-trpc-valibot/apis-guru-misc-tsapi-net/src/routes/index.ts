import { initTRPC } from '@trpc/server'
import { SurveysRouter } from './surveys'

const t = initTRPC.create()

export const appRouter = t.router({ Surveys: SurveysRouter })
