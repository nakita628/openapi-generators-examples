import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const topicsRouter = t.router({
  postTopicsTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.String,
          qos: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
          ),
          retain: Schema.optionalKey(Schema.Boolean),
          contentType: Schema.optionalKey(Schema.String),
          responseTopic: Schema.optionalKey(Schema.String),
          messageExpiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          payload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
