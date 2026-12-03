import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTargetsForPolicyResponseSchema, PolicyIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PolicyId: z.intersection(
          PolicyIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
            }),
        ),
      }),
    )
    .output(ListTargetsForPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
