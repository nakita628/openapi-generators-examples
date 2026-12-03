import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListImagePackagesResponseSchema } from '../components'

export const postListImagePackages = os
  .route({
    method: 'POST',
    path: '/ListImagePackages',
    description:
      'List the Packages that are associated with an Image Build Version, as determined by Amazon Web Services Systems Manager Inventory at build time.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
        ),
    }),
  )
  .output(ListImagePackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
