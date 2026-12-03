import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

const t = initTRPC.create()

export const vpclinksRouter = t.router({
  getVpclinks: t.procedure
    .input(z.object({ position: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .output(VpcLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpclinks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpclinksVpclinkId: t.procedure
    .input(z.object({ vpclink_id: z.string() }))
    .output(VpcLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpclinksVpclinkId: t.procedure.input(z.object({ vpclink_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVpclinksVpclinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
