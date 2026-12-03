import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyParamSchema, EmailResponseSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
