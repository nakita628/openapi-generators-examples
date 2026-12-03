import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRelatedItemsOutputSchema } from '../components'

export const postListRelatedItems = os
  .route({
    method: 'POST',
    path: '/listRelatedItems',
    description: 'List all related items for an incident record.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
        }),
    }),
  )
  .output(ListRelatedItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
