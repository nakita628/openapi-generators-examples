import { initTRPC } from '@trpc/server'
import { EarlyDayMotionRouter } from './early-day-motion'
import { EarlyDayMotionsRouter } from './early-day-motions'
import { oralquestionsRouter } from './oralquestions'
import { oralquestiontimesRouter } from './oralquestiontimes'

const t = initTRPC.create()

export const appRouter = t.router({
  EarlyDayMotion: EarlyDayMotionRouter,
  EarlyDayMotions: EarlyDayMotionsRouter,
  oralquestions: oralquestionsRouter,
  oralquestiontimes: oralquestiontimesRouter,
})
