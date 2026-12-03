import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkAclRouter = t.router({
  getActionCreateNetworkAcl: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateNetworkAcl'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkAcl: t.procedure
    .input(z.object({ Action: z.literal('CreateNetworkAcl'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
