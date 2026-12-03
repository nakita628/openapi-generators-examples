import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SurveySchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveys: t.procedure.output(z.array(SurveySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
