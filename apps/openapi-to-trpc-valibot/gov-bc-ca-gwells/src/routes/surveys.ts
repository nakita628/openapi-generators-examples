import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SurveySchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveys: t.procedure.output(v.array(SurveySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
