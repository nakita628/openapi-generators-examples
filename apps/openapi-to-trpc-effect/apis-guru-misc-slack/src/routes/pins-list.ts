import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  getPinsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, channel: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Schema for successful response from pins.list method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
