import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListNotificationsOutputSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          WorkloadId: v.pipe(
            v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
            v.description(
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
            ),
          ),
        }),
      ),
    )
    .output(ListNotificationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
