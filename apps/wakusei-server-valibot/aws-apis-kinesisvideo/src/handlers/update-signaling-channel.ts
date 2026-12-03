import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageTtlSecondsSchema, UpdateSignalingChannelOutputSchema } from '../components'

export const postUpdateSignalingChannel = os
  .route({
    method: 'POST',
    path: '/updateSignalingChannel',
    description:
      "<p>Updates the existing signaling channel. This is an asynchronous operation and takes time to complete. </p> <p>If the <code>MessageTtlSeconds</code> value is updated (either increased or reduced), it only applies to new messages sent via this channel after it's been updated. Existing messages are still expired as per the previous <code>MessageTtlSeconds</code> value.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChannelARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
        ),
      ),
      CurrentVersion: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The current version of the signaling channel that you want to update.'),
      ),
      SingleMasterConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MessageTtlSeconds: v.intersect([
                MessageTtlSecondsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
