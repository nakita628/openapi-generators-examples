import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResourcesResponseSchema, StringSchema } from '../components'

export const postListresources = os
  .route({
    method: 'POST',
    path: '/listresources',
    description:
      'Lists the resources that you added to a resource share or the resources that are shared with you.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceOwner: z
        .enum(['SELF', 'OTHER-ACCOUNTS'])
        .meta({
          description:
            '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
        }),
      principal: z
        .string()
        .meta({
          description:
            'Specifies that you want to list only the resource shares that are associated with the specified principal.',
        })
        .exactOptional(),
      resourceType: z
        .string()
        .meta({
          description:
            '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
        })
        .exactOptional(),
      resourceArns: z
        .array(StringSchema)
        .meta({
          description:
            'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        })
        .exactOptional(),
      resourceShareArns: z
        .array(StringSchema)
        .meta({
          description:
            'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        })
        .exactOptional(),
      resourceRegionScope: z
        .enum(['ALL', 'REGIONAL', 'GLOBAL'])
        .meta({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
