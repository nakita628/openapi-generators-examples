import { os } from '@orpc/server'
import * as z from 'zod'
import { CategorySchema, PublisherIdSchema, TypeNamePrefixSchema } from '../components'

export const getActionListTypes = os
  .route({
    method: 'GET',
    path: '/#Action=ListTypes',
    description:
      'Returns summary information about extension that have been registered with CloudFormation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Visibility: z.enum(['PUBLIC', 'PRIVATE']).exactOptional(),
      ProvisioningType: z.enum(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE']).exactOptional(),
      DeprecatedStatus: z.enum(['LIVE', 'DEPRECATED']).exactOptional(),
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      Filters: z
        .object({
          Category: z
            .intersection(
              CategorySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                }),
            )
            .exactOptional(),
          PublisherId: z
            .intersection(
              PublisherIdSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                }),
            )
            .exactOptional(),
          TypeNamePrefix: z
            .intersection(
              TypeNamePrefixSchema,
              z.any().meta({ description: 'A prefix to use as a filter for results.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Filter criteria to use in determining which extensions to return.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ListTypes'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTypes = os
  .route({
    method: 'POST',
    path: '/#Action=ListTypes',
    description:
      'Returns summary information about extension that have been registered with CloudFormation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListTypes'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
