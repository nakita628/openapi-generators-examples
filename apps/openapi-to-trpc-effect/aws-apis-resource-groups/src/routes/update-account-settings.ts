import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const updateAccountSettingsRouter = t.router({
  postUpdateAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupLifecycleEventsDesiredStatus: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
              description:
                'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAccountSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
