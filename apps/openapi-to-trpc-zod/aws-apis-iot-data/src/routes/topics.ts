import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const topicsRouter = t.router({
  postTopicsTopic: t.procedure
    .input(
      z.object({
        topic: z.string(),
        qos: z.int().min(0).max(1).exactOptional(),
        retain: z.boolean().exactOptional(),
        contentType: z.string().exactOptional(),
        responseTopic: z.string().exactOptional(),
        messageExpiry: z.int().exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
