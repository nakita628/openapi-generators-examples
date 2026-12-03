import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiGetProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
