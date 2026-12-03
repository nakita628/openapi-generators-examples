import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const updateAccountSettingsRouter = t.router({
  postUpdateAccountSettings: t.procedure
    .input(
      v.partial(
        v.object({
          GroupLifecycleEventsDesiredStatus: v.pipe(
            v.picklist(['ACTIVE', 'INACTIVE']),
            v.description(
              'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateAccountSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
