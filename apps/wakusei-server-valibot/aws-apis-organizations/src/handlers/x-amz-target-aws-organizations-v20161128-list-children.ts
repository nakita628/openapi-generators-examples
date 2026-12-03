import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChildTypeSchema, ListChildrenResponseSchema, ParentIdSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListChildren = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
    description:
      "<p>Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with <a>ListParents</a> enables you to traverse the tree structure that makes up this root.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ParentId: v.intersect([
        ParentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
          ),
        ),
      ]),
      ChildType: v.intersect([
        ChildTypeSchema,
        v.pipe(
          v.any(),
          v.description('Filters the output to include only the specified child type.'),
        ),
      ]),
    }),
  )
  .output(ListChildrenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
