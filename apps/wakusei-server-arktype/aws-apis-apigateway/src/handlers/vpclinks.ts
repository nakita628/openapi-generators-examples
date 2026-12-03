import { os } from '@orpc/server'
import { type } from 'arktype'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

export const getVpclinks = os
  .route({
    method: 'GET',
    path: '/vpclinks',
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
    successDescription: 'Success',
  })
  .input(
    type({
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VpcLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVpclinks = os
  .route({
    method: 'POST',
    path: '/vpclinks',
    description:
      "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string').describe('The name used to label and identify the VPC link.'),
      'description?': type('string').describe('The description of the VPC link.'),
      targetArns: type(StringSchema)
        .array()
        .describe(
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    }),
  )
  .output(VpcLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVpclinksVpclinkId = os
  .route({
    method: 'GET',
    path: '/vpclinks/{vpclink_id}',
    description: "Gets a specified VPC link under the caller's account in a region.",
    successDescription: 'Success',
  })
  .input(type({ vpclink_id: type('string') }))
  .output(VpcLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVpclinksVpclinkId = os
  .route({
    method: 'DELETE',
    path: '/vpclinks/{vpclink_id}',
    description: 'Deletes an existing VpcLink of a specified identifier.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ vpclink_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVpclinksVpclinkId = os
  .route({
    method: 'PATCH',
    path: '/vpclinks/{vpclink_id}',
    description: 'Updates an existing VpcLink of a specified identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      vpclink_id: type('string'),
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    }),
  )
  .output(VpcLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
