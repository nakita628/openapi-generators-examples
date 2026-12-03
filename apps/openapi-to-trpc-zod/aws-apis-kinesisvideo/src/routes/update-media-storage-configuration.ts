import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MediaStorageConfigurationStatusSchema,
  ResourceARNSchema,
  UpdateMediaStorageConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const updateMediaStorageConfigurationRouter = t.router({
  postUpdateMediaStorageConfiguration: t.procedure
    .input(
      z.object({
        ChannelARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
        MediaStorageConfiguration: z
          .object({
            StreamARN: z
              .intersection(
                ResourceARNSchema,
                z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
              )
              .exactOptional(),
            Status: z
              .intersection(
                MediaStorageConfigurationStatusSchema,
                z.any().meta({ description: 'The status of the media storage configuration.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A structure that encapsulates, or contains, the media storage configuration properties.',
          }),
      }),
    )
    .output(UpdateMediaStorageConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
