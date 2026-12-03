import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagResourceResultSchema, TagValueSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/tagResource',
    description: 'Associates a set of provided tags with a notification rule.',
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
        v.description('The Amazon Resource Name (ARN) of the notification rule to tag.'),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
        ),
      ),
    }),
  )
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
