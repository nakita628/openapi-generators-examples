import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResultSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/listTagsForResource',
    description: 'Returns a list of the tags associated with a notification rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) for the notification rule.'),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
