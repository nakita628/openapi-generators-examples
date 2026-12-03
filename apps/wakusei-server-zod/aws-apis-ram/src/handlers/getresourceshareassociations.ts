import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourceShareAssociationsResponseSchema, StringSchema } from '../components'

export const postGetresourceshareassociations = os
  .route({
    method: 'POST',
    path: '/getresourceshareassociations',
    description:
      'Retrieves the lists of resources and principals that associated for resource shares that you own.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      associationType: z
        .enum(['PRINCIPAL', 'RESOURCE'])
        .meta({
          description:
            '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
        }),
      resourceShareArns: z
        .array(StringSchema)
        .meta({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        })
        .exactOptional(),
      resourceArn: z
        .string()
        .meta({
          description:
            '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
        })
        .exactOptional(),
      principal: z
        .string()
        .meta({
          description:
            '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
        })
        .exactOptional(),
      associationStatus: z
        .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
        .meta({
          description:
            'Specifies that you want to retrieve only associations that have this status.',
        })
        .exactOptional(),
    }),
  )
  .output(GetResourceShareAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
