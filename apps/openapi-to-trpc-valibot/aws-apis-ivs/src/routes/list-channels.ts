import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListChannelsRouter = t.router({
  postListChannels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filterByName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Filters the channel list to match the specified name.'),
          ),
          filterByRecordingConfigurationArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description(
              'Filters the channel list to match the specified recording-configuration ARN.',
            ),
          ),
        }),
      ),
    )
    .output(ListChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
