import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ChannelName: type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      'ChannelType?': type("'SINGLE_MASTER' | 'FULL_MESH'").describe(
        'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
      ),
      'SingleMasterConfiguration?': type({
        'MessageTtlSeconds?': type(MessageTtlSecondsSchema).and(
          type('unknown').describe(
            'The period of time a signaling channel retains undelivered messages before they are discarded.',
          ),
        ),
      }).describe(
        'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe('A set of tags (key-value pairs) that you want to associate with this channel.'),
    }),
  )
  .output(CreateSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
