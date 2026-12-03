import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcAttributeRouter = t.router({
  getActionModifyVpcAttribute: t.procedure
    .input(
      z.object({
        EnableDnsHostnames: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        EnableDnsSupport: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        VpcId: z.string(),
        EnableNetworkAddressUsageMetrics: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Action: z.literal('ModifyVpcAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcAttribute: t.procedure
    .input(z.object({ Action: z.literal('ModifyVpcAttribute'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
