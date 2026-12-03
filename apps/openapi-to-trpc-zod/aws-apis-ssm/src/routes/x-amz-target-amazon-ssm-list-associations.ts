import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationFilterListSchema, ListAssociationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListAssociationsRouter = t.router({
  postXAmzTargetAmazonSSMListAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationFilterList: z
          .intersection(
            AssociationFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
