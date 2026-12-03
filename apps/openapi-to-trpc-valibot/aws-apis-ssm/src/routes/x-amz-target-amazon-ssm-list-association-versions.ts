import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListAssociationVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListAssociationVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(
            v.any(),
            v.description('The association ID for which you want to view all versions.'),
          ),
        ]),
      }),
    )
    .output(ListAssociationVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
