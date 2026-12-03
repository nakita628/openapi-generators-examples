import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const restMethodFlickrTestEchoRouter = t.router({
  getRestMethodFlickrTestEcho: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, echo: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          echo: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
