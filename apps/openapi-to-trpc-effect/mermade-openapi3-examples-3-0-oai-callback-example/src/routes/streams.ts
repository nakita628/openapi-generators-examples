import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callbackUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ jsonSchemaExamples: ['https://tonys-server.com'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.annotate({
            description: 'this unique identifier allows management of the subscription',
            jsonSchemaExamples: ['2531329f-fb09-4ef7-887e-84e648214436'],
          }),
        }).annotate({ description: 'subscription information' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
