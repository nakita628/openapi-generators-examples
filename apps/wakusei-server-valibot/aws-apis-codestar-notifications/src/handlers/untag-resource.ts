import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
    }),
  )
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
