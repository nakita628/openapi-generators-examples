import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      datasetArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
        v.description(
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(ItemSchema), v.minLength(1), v.maxLength(10)),
        v.description('A list of item data.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
