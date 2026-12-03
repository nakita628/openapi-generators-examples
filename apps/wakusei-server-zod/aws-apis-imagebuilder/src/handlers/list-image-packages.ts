import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      imageBuildVersionArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .meta({
          description:
            'Filter results for the ListImagePackages request by the Image Build Version ARN',
        }),
    }),
  )
  .output(ListImagePackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
