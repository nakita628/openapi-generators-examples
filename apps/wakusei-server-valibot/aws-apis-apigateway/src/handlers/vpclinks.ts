import { os } from '@orpc/server'
import * as v from 'valibot'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

export const getVpclinks = os
  .route({
    method: 'GET',
    path: '/vpclinks',
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      name: v.pipe(v.string(), v.description('The name used to label and identify the VPC link.')),
      description: v.optional(
        v.pipe(v.string(), v.description('The description of the VPC link.')),
      ),
      targetArns: v.pipe(
        v.array(StringSchema),
        v.description(
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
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
  .input(v.object({ vpclink_id: v.string() }))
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
  .input(v.object({ vpclink_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVpclinksVpclinkId = os
  .route({
    method: 'PATCH',
    path: '/vpclinks/{vpclink_id}',
    description: 'Updates an existing VpcLink of a specified identifier.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      vpclink_id: v.string(),
      patchOperations: v.optional(
        v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      ),
    }),
  )
  .output(VpcLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
