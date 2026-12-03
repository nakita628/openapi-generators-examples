import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListNotificationsOutputSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          WorkloadId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
              description:
                'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNotificationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
