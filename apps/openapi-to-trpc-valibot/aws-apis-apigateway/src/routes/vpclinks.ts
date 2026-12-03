import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

const t = initTRPC.create()

export const vpclinksRouter = t.router({
  getVpclinks: t.procedure
    .input(v.partial(v.object({ position: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .output(VpcLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpclinks: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name used to label and identify the VPC link.'),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpclinksVpclinkId: t.procedure
    .input(v.object({ vpclink_id: v.string() }))
    .output(VpcLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpclinksVpclinkId: t.procedure.input(v.object({ vpclink_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVpclinksVpclinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
