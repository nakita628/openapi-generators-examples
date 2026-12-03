import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListChannelsRouter = t.router({
  postListChannels: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filterByName: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(0)
          .max(128)
          .meta({ description: 'Filters the channel list to match the specified name.' })
          .exactOptional(),
        filterByRecordingConfigurationArn: z
          .string()
          .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
          .min(0)
          .max(128)
          .meta({
            description:
              'Filters the channel list to match the specified recording-configuration ARN.',
          })
          .exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
