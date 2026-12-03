import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BundleDiffSchema,
  DecisionLogSchema,
  DecisionSchema,
  DecisionSettingsSchema,
  PolicyBundleSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const ownerRouter = t.router({
  getOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          status: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String),
          build_number: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DecisionLogSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          input: Schema.String,
          metadata: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DecisionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DecisionSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DecisionSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DecisionLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(PolicyBundleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          dry: Schema.optionalKey(Schema.Boolean),
          policies: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String.annotate({ description: 'policy content' })),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleDiffSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundlePolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          policyName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
