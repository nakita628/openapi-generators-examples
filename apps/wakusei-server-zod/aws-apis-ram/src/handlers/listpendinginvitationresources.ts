import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPendingInvitationResourcesResponseSchema } from '../components'

export const postListpendinginvitationresources = os
  .route({
    method: 'POST',
    path: '/listpendinginvitationresources',
    description:
      "Lists the resources in a resource share that is shared with you but for which the invitation is still <code>PENDING</code>. That means that you haven't accepted or rejected the invitation and the invitation hasn't expired.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceShareInvitationArn: z
        .string()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
        }),
      resourceRegionScope: z
        .enum(['ALL', 'REGIONAL', 'GLOBAL'])
        .meta({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListPendingInvitationResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
