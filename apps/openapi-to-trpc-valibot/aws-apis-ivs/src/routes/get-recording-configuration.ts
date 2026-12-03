import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetRecordingConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const GetRecordingConfigurationRouter = t.router({
  postGetRecordingConfiguration: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the recording configuration to be retrieved.'),
        ),
      }),
    )
    .output(GetRecordingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
