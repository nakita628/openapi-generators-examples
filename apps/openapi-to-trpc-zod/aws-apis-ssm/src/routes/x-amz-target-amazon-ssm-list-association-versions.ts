import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListAssociationVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListAssociationVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({ description: 'The association ID for which you want to view all versions.' }),
        ),
      }),
    )
    .output(ListAssociationVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
