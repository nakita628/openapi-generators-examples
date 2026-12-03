import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourceSharesResponseSchema, StringSchema, TagFilterSchema } from '../components'

export const postGetresourceshares = os
  .route({
    method: 'POST',
    path: '/getresourceshares',
    description:
      'Retrieves details about the resource shares that you own or that are shared with you.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceShareArns: z
        .array(StringSchema)
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        })
        .exactOptional(),
      resourceShareStatus: z
        .enum(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED'])
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that have this status.',
        })
        .exactOptional(),
      resourceOwner: z
        .enum(['SELF', 'OTHER-ACCOUNTS'])
        .meta({
          description:
            '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
        }),
      name: z
        .string()
        .meta({
          description:
            'Specifies the name of an individual resource share that you want to retrieve details about.',
        })
        .exactOptional(),
      tagFilters: z
        .array(TagFilterSchema)
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        })
        .exactOptional(),
      permissionArn: z
        .string()
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        })
        .exactOptional(),
      permissionVersion: z
        .int()
        .meta({
          description:
            'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
        })
        .exactOptional(),
    }),
  )
  .output(GetResourceSharesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
