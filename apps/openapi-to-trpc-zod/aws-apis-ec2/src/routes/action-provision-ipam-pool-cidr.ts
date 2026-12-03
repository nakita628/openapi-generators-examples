import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionIpamPoolCidrRouter = t.router({
  getActionProvisionIpamPoolCidr: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        Cidr: z.string().exactOptional(),
        CidrAuthorizationContext: z
          .object({
            Message: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The plain-text authorization message for the prefix and account.',
                  }),
              )
              .exactOptional(),
            Signature: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The signed authorization message for the prefix and account.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
          })
          .exactOptional(),
        NetmaskLength: z.int().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ProvisionIpamPoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionIpamPoolCidr: t.procedure
    .input(
      z.object({ Action: z.literal('ProvisionIpamPoolCidr'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
