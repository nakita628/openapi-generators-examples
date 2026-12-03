import { os } from '@orpc/server'
import * as z from 'zod'
import { TagResourceResultSchema, TagValueSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/tagResource',
    description: 'Associates a set of provided tags with a notification rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule to tag.' }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
        }),
    }),
  )
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
