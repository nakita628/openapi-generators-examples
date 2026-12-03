import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NullableBooleanSchema, UpdateGroupResultSchema } from '../components'

const t = initTRPC.create()

export const UpdateGroupRouter = t.router({
  postUpdateGroup: t.procedure
    .input(
      z.object({
        GroupName: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The case-sensitive name of the group.' })
          .exactOptional(),
        GroupARN: z
          .string()
          .min(1)
          .max(400)
          .meta({ description: 'The ARN that was generated upon creation.' })
          .exactOptional(),
        FilterExpression: z
          .string()
          .meta({
            description:
              'The updated filter expression defining criteria by which to group traces.',
          })
          .exactOptional(),
        InsightsConfiguration: z
          .object({
            InsightsEnabled: z
              .intersection(
                NullableBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                  }),
              )
              .exactOptional(),
            NotificationsEnabled: z
              .intersection(
                NullableBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The structure containing configurations related to insights.' })
          .exactOptional(),
      }),
    )
    .output(UpdateGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
