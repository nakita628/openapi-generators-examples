import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResultSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/listTagsForResource',
    description: 'Returns a list of the tags associated with a notification rule.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) for the notification rule.'),
      ),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
