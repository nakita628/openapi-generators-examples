import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AiAgentSchema } from '../components'

const t = initTRPC.create()

export const aiAgentDefaultRouter = t.router({
  getAiAgentDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['ask', 'text_gen', 'extract', 'extract_structured']),
          language: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AiAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
