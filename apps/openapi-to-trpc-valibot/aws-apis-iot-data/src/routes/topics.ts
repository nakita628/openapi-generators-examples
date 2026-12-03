import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const topicsRouter = t.router({
  postTopicsTopic: t.procedure
    .input(
      v.object({
        topic: v.string(),
        qos: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))),
        retain: v.optional(v.boolean()),
        contentType: v.optional(v.string()),
        responseTopic: v.optional(v.string()),
        messageExpiry: v.optional(v.pipe(v.number(), v.integer())),
        payload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
