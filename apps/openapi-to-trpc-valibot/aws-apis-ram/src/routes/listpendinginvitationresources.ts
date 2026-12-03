import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPendingInvitationResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const listpendinginvitationresourcesRouter = t.router({
  postListpendinginvitationresources: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceShareInvitationArn: v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
          ),
        ),
        resourceRegionScope: v.optional(
          v.pipe(
            v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
            v.description(
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(ListPendingInvitationResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
