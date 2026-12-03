import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListImageBuildVersionsResponseSchema } from '../components'

export const postListImageBuildVersions = os
  .route({
    method: 'POST',
    path: '/ListImageBuildVersions',
    description: 'Returns a list of image build versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      imageVersionArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
        }),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(ListImageBuildVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
