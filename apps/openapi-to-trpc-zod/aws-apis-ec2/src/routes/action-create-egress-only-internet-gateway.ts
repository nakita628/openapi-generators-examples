import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEgressOnlyInternetGatewayRouter = t.router({
  getActionCreateEgressOnlyInternetGateway: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        VpcId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateEgressOnlyInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEgressOnlyInternetGateway: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateEgressOnlyInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
