import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      datasetArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        ),
      items: type(type(ItemSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of item data.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
