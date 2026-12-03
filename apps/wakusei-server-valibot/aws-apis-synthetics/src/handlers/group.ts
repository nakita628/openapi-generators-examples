import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssociateResourceResponseSchema,
  CreateGroupResponseSchema,
  DeleteGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetGroupResponseSchema,
  ListGroupResourcesResponseSchema,
  TagValueSchema,
} from '../components'

export const patchGroupGroupIdentifierAssociate = os
  .route({
    method: 'PATCH',
    path: '/group/{groupIdentifier}/associate',
    description:
      '<p>Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>You must run this operation in the Region where the canary exists.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('The ARN of the canary that you want to associate with the specified group.'),
      ),
    }),
  )
  .output(AssociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroup = os
  .route({
    method: 'POST',
    path: '/group',
    description:
      '<p>Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>Groups are global resources. When you create a group, it is replicated across Amazon Web Services Regions, and you can view it and add canaries to it from any Region. Although the group ARN format reflects the Region name where it was created, a group is not constrained to any Region. This means that you can put canaries from multiple Regions into the same group, and then use that group to view and manage all of those canaries in a single view.</p> <p>Groups are supported in all Regions except the Regions that are disabled by default. For more information about these Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable">Enabling a Region</a>.</p> <p>Each group can contain as many as 10 canaries. You can have as many as 20 groups in your account. Any single canary can be a member of up to 10 groups.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
          ),
        ),
      ),
    }),
  )
  .output(CreateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdentifier = os
  .route({
    method: 'GET',
    path: '/group/{groupIdentifier}',
    description:
      'Returns information about one group. Groups are a global resource, so you can use this operation from any Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({ groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
  )
  .output(GetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupGroupIdentifier = os
  .route({
    method: 'DELETE',
    path: '/group/{groupIdentifier}',
    description:
      "<p>Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. </p> <p>Groups are a global resource that appear in all Regions, but the request to delete a group must be made from its home Region. You can find the home Region of a group within its ARN.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({ groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
  )
  .output(DeleteGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupGroupIdentifierDisassociate = os
  .route({
    method: 'PATCH',
    path: '/group/{groupIdentifier}/disassociate',
    description:
      'Removes a canary from a group. You must run this operation in the Region where the canary exists.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('The ARN of the canary that you want to remove from the specified group.'),
      ),
    }),
  )
  .output(DisassociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupGroupIdentifierResources = os
  .route({
    method: 'POST',
    path: '/group/{groupIdentifier}/resources',
    description:
      'This operation returns a list of the ARNs of the canaries that are associated with the specified group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListGroupResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
