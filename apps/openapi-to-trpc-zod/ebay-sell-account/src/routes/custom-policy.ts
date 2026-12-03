import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomPolicyCreateRequestSchema,
  CustomPolicyResponseSchema,
  CustomPolicySchema,
} from '../components'

const t = initTRPC.create()

export const customPolicyRouter = t.router({
  getCustomPolicy: t.procedure
    .input(z.object({ policy_types: z.string().exactOptional() }))
    .output(CustomPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomPolicy: t.procedure
    .input(
      CustomPolicyCreateRequestSchema.meta({
        description: 'Request to create a new Custom Policy.',
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomPolicyCustomPolicyId: t.procedure
    .input(z.object({ custom_policy_id: z.string() }))
    .output(CustomPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomPolicyCustomPolicyId: t.procedure
    .input(
      z.object({
        custom_policy_id: z.string(),
        description: z
          .string()
          .meta({
            description:
              "Details of the seller's specific policy and terms for this policy.<br/><br/><b>Max length:</b> 15,000",
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to detailed policy information.<br/><br/><b>Max length:</b> 65',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller, policy type, and eBay marketplace.<br /><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br/><br/><b>Max length:</b> 65',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
