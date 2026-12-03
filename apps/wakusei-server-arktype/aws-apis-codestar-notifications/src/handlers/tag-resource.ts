import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagResourceResultSchema, TagValueSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/tagResource',
    description: 'Associates a set of provided tags with a notification rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule to tag.'),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
      ),
    }),
  )
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
