import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  putWebhooksFirehose: t.procedure
    .input(
      z.object({
        secret: z
          .string()
          .meta({
            description: 'A cryptographically secure secret, generated and provided by your client',
            examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            examples: ['https://brainpower.co/enode-webhooks/firehose'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksFirehoseTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
