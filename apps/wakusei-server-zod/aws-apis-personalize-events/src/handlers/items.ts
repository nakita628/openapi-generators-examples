import { os } from '@orpc/server'
import * as z from 'zod'
import { ItemSchema } from '../components'

export const postItems = os
  .route({
    method: 'POST',
    path: '/items',
    description:
      'Adds one or more items to an Items dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datasetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        }),
      items: z.array(ItemSchema).min(1).max(10).meta({ description: 'A list of item data.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
