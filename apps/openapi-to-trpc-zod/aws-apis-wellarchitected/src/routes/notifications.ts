import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNotificationsOutputSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          })
          .exactOptional(),
      }),
    )
    .output(ListNotificationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
