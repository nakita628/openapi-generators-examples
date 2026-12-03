import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRelatedItemsOutputSchema } from '../components'

export const postListRelatedItems = os
  .route({
    method: 'POST',
    path: '/listRelatedItems',
    description: 'List all related items for an incident record.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
        ),
    }),
  )
  .output(ListRelatedItemsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
