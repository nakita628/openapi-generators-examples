import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OpenAIModelInfoSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(Schema.toStandardSchemaV1(OpenAIModelInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
