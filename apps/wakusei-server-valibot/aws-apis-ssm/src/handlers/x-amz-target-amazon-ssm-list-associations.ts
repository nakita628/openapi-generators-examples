import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationFilterListSchema, ListAssociationsResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListAssociations',
    description:
      'Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a capability of Amazon Web Services Systems Manager.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AssociationFilterList: v.optional(
        v.intersect([
          AssociationFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>One or more filters. Use a filter to return a more specific list of results.</p> <note> <p>Filtering associations using the <code>InstanceID</code> attribute only returns legacy associations created using the <code>InstanceID</code> attribute. Associations targeting the managed node that are part of the Target Attributes <code>ResourceGroup</code> or <code>Tags</code> aren't returned.</p> </note>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
