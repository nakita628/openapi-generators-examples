import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResultSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/listTagsForResource',
    description: 'Returns a list of the tags associated with a notification rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
