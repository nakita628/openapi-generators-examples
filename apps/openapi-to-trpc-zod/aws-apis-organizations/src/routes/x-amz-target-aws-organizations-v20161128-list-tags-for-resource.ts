import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, TaggableResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListTagsForResourceRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListTagsForResource: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        ResourceId: z.intersection(
          TaggableResourceIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the resource with the tags to list.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
