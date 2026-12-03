import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateDataRetentionOutputSchema } from '../components'

const t = initTRPC.create()

export const updateDataRetentionRouter = t.router({
  postUpdateDataRetention: t.procedure
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream whose retention period you want to change.'),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
            ),
          ),
        ),
        CurrentVersion: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
          ),
        ),
        Operation: v.pipe(
          v.picklist(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION']),
          v.description('Indicates whether you want to increase or decrease the retention period.'),
        ),
        DataRetentionChangeInHours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
          ),
        ),
      }),
    )
    .output(UpdateDataRetentionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
