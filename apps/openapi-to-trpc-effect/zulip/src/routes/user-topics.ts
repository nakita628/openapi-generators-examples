import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const userTopicsRouter = t.router({
  postUserTopics: t.procedure.output(Schema.toStandardSchemaV1(JsonSuccessSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
