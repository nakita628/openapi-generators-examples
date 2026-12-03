import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CustomPolicyCreateRequestSchema,
  CustomPolicyResponseSchema,
  CustomPolicySchema,
} from '../components'

const t = initTRPC.create()

export const customPolicyRouter = t.router({
  getCustomPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ policy_types: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(CustomPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CustomPolicyCreateRequestSchema.annotate({
          description: 'Request to create a new Custom Policy.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomPolicyCustomPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_policy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomPolicyCustomPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_policy_id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Details of the seller's specific policy and terms for this policy.<br/><br/><b>Max length:</b> 15,000",
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to detailed policy information.<br/><br/><b>Max length:</b> 65',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller, policy type, and eBay marketplace.<br /><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br/><br/><b>Max length:</b> 65',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
