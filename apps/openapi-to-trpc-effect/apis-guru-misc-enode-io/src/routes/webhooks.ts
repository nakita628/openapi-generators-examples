import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  putWebhooksFirehose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cryptographically secure secret, generated and provided by your client',
              jsonSchemaExamples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTPS url to which Enode should POST the event payload when a watched property changes',
              jsonSchemaExamples: ['https://brainpower.co/enode-webhooks/firehose'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksFirehoseTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
