import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Enable or disable webhook notifications on the project',
              }),
            ),
            topics: Schema.optionalKey(
              Schema.Array(TopicsValueSchema).annotate({
                description: 'List of topics to send notifications for',
              }),
            ),
            source_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The Hookdeck Source to send the webhook to' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['enabled', 'topics', 'source_id'].includes(key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToggleWebhookNotificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
