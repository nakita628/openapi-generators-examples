import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResultSchema } from '../components'

export const postUntagResourceResourceArnTagKeys = os
  .route({
    method: 'POST',
    path: '/untagResource/{resourceArn}#tagKeys',
    description:
      'Removes the association between one or more provided tags and a notification rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string').and(
        /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
      ),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    }),
  )
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
