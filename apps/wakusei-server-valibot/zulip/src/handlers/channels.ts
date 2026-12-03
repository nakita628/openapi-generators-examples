import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

export const postChannelsCreate = os
  .route({
    method: 'POST',
    path: '/channels/create',
    tags: ['channels'],
    summary: 'Create a channel',
    description:
      'Create a new [channel](/help/create-channels), and optionally subscribe\nusers to the newly created channel.\n\nThe initial [channel settings](/api/update-stream) will be determined\nby the optional parameters, like `invite_only`, detailed below.\n\n**Changes**: New in Zulip 11.0 (feature level 417). Previously, this was\nonly possible via the [`POST /api/subscribe`](/api/subscribe) endpoint,\nwhich handles both channel subscription and creation.\n',
    successDescription: 'Success.',
  })
  .output(
    v.pipe(
      v.intersect([
        JsonSuccessBaseSchema,
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the newly created channel.'),
            ),
          }),
        ),
      ]),
      v.metadata({ examples: [{ result: 'success', msg: '', id: 50 }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
