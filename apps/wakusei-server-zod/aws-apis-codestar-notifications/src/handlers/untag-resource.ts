import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      resourceArn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
    }),
  )
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
