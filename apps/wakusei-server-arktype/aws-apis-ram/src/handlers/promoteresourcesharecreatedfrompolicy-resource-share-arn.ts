import { os } from '@orpc/server'
import { type } from 'arktype'
import { PromoteResourceShareCreatedFromPolicyResponseSchema } from '../components'

export const postPromoteresourcesharecreatedfrompolicyResourceShareArn = os
  .route({
    method: 'POST',
    path: '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
    description:
      "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation promotes the resource share to a <code>STANDARD</code> resource share that is fully manageable in RAM. When you promote a resource share, you can then manage the resource share in RAM and it becomes visible to all of the principals you shared it with.</p> <important> <p>Before you perform this operation, you should first run <a>PromotePermissionCreatedFromPolicy</a>to ensure that you have an appropriate customer managed permission that can be associated with this resource share after its is promoted. If this operation can't find a managed permission that exactly matches the existing <code>CREATED_FROM_POLICY</code> permission, then this operation fails.</p> </important>",
    successDescription: 'Success',
  })
  .input(type({ resourceShareArn: type('string') }))
  .output(PromoteResourceShareCreatedFromPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
