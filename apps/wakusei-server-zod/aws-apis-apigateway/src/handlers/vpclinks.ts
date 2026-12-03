import { os } from '@orpc/server'
import * as z from 'zod'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

export const getVpclinks = os
  .route({
    method: 'GET',
    path: '/vpclinks',
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      name: z.string().meta({ description: 'The name used to label and identify the VPC link.' }),
      description: z
        .string()
        .meta({ description: 'The description of the VPC link.' })
        .exactOptional(),
      targetArns: z
        .array(StringSchema)
        .meta({
          description:
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        })
        .exactOptional(),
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
  .input(z.object({ vpclink_id: z.string() }))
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
  .input(z.object({ vpclink_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVpclinksVpclinkId = os
  .route({
    method: 'PATCH',
    path: '/vpclinks/{vpclink_id}',
    description: 'Updates an existing VpcLink of a specified identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      vpclink_id: z.string(),
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
  )
  .output(VpcLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
