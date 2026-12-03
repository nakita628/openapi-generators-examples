import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  putWebhooksFirehose: t.procedure
    .input(
      v.partial(
        v.object({
          secret: v.pipe(
            v.string(),
            v.description(
              'A cryptographically secure secret, generated and provided by your client',
            ),
            v.metadata({ examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            ),
            v.metadata({ examples: ['https://brainpower.co/enode-webhooks/firehose'] }),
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
