import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateSignalingChannelOutputSchema,
  MessageTtlSecondsSchema,
  TagSchema,
} from '../components'

export const postCreateSignalingChannel = os
  .route({
    method: 'POST',
    path: '/createSignalingChannel',
    description:
      '<p>Creates a signaling channel. </p> <p> <code>CreateSignalingChannel</code> is an asynchronous operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChannelName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      ),
      ChannelType: v.optional(
        v.pipe(
          v.picklist(['SINGLE_MASTER', 'FULL_MESH']),
          v.description(
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
          ),
        ),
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
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'A set of tags (key-value pairs) that you want to associate with this channel.',
          ),
        ),
      ),
    }),
  )
  .output(CreateSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
