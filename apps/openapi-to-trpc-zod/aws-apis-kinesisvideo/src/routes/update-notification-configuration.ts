import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationStatusSchema,
  NotificationDestinationConfigSchema,
  UpdateNotificationConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const updateNotificationConfigurationRouter = t.router({
  postUpdateNotificationConfiguration: t.procedure
    .input(
      z.object({
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          })
          .exactOptional(),
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          })
          .exactOptional(),
        NotificationConfiguration: z
          .object({
            Status: z
              .intersection(
                ConfigurationStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates if a notification configuration is enabled or disabled.',
                  }),
              )
              .exactOptional(),
            DestinationConfig: z
              .intersection(
                NotificationDestinationConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination information required to deliver a notification to a customer.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateNotificationConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
