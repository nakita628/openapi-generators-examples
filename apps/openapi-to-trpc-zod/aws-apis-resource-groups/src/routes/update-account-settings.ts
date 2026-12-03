import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const updateAccountSettingsRouter = t.router({
  postUpdateAccountSettings: t.procedure
    .input(
      z.object({
        GroupLifecycleEventsDesiredStatus: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAccountSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
