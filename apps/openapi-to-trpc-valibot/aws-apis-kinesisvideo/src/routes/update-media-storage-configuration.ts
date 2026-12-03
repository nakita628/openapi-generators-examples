import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MediaStorageConfigurationStatusSchema,
  ResourceARNSchema,
  UpdateMediaStorageConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const updateMediaStorageConfigurationRouter = t.router({
  postUpdateMediaStorageConfiguration: t.procedure
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the channel.'),
        ),
        MediaStorageConfiguration: v.pipe(
          v.partial(
            v.object({
              StreamARN: v.intersect([
                ResourceARNSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream ')),
              ]),
              Status: v.intersect([
                MediaStorageConfigurationStatusSchema,
                v.pipe(v.any(), v.description('The status of the media storage configuration.')),
              ]),
            }),
          ),
          v.description(
            'A structure that encapsulates, or contains, the media storage configuration properties.',
          ),
        ),
      }),
    )
    .output(UpdateMediaStorageConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
