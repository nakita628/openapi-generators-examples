import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SurveySchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SurveySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
