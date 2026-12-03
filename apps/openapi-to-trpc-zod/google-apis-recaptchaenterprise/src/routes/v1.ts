import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
  GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
  GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema,
  GoogleCloudRecaptchaenterpriseV1AssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1EventSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
  GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
  GoogleCloudRecaptchaenterpriseV1KeySchema,
  GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1MetricsSchema,
  GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
  GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema,
  GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema,
  GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
  GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionEventSchema,
  GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
  GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1KeyRetrieveLegacySecretKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        androidSettings: GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by Android apps.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp corresponding to the creation of this key.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable display name of this key. Modifiable by user.' })
          .exactOptional(),
        iosSettings: GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by iOS apps.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'See Creating and managing labels.' })
          .exactOptional(),
        testingOptions: GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.meta({
          description: 'Options for user acceptance testing.',
        }).exactOptional(),
        wafSettings: GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.meta({
          description: 'Settings for WAF',
        }).exactOptional(),
        webSettings: GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by websites.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAnnotate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        annotation: z
          .enum([
            'ANNOTATION_UNSPECIFIED',
            'LEGITIMATE',
            'FRAUDULENT',
            'PASSWORD_CORRECT',
            'PASSWORD_INCORRECT',
          ])
          .meta({
            description:
              'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
          })
          .exactOptional(),
        hashedAccountId: z
          .string()
          .meta({
            description:
              'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
          })
          .exactOptional(),
        reasons: z
          .array(
            z.enum([
              'REASON_UNSPECIFIED',
              'CHARGEBACK',
              'CHARGEBACK_FRAUD',
              'CHARGEBACK_DISPUTE',
              'REFUND',
              'REFUND_FRAUD',
              'TRANSACTION_ACCEPTED',
              'TRANSACTION_DECLINED',
              'PAYMENT_HEURISTICS',
              'INITIATED_TWO_FACTOR',
              'PASSED_TWO_FACTOR',
              'FAILED_TWO_FACTOR',
              'CORRECT_PASSWORD',
              'INCORRECT_PASSWORD',
              'SOCIAL_SPAM',
            ]),
          )
          .meta({
            description:
              'Optional. Optional reasons for the annotation that will be assigned to the Event.',
          })
          .exactOptional(),
        transactionEvent: GoogleCloudRecaptchaenterpriseV1TransactionEventSchema.meta({
          description:
            'Optional. If the assessment is part of a payment transaction, provide details on payment lifecycle events that occur in the transaction.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMigrate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        skipBillingCheck: z
          .boolean()
          .meta({
            description:
              'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAssessments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountDefenderAssessment:
          GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema.meta({
            description:
              'Assessment returned by account defender when a hashed_account_id is provided.',
          }).exactOptional(),
        accountVerification: GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema.meta({
          description:
            'Account verification information for identity verification. The assessment event must include a token and site key to use this feature.',
        }).exactOptional(),
        event: GoogleCloudRecaptchaenterpriseV1EventSchema.meta({
          description: 'The event being assessed.',
        }).exactOptional(),
        firewallPolicyAssessment:
          GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema.meta({
            description:
              'Assessment returned when firewall policies belonging to the project are evaluated using the field firewall_policy_evaluation.',
          }).exactOptional(),
        fraudPreventionAssessment:
          GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema.meta({
            description:
              'Assessment returned by Fraud Prevention when TransactionData is provided.',
          }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
            readOnly: true,
          })
          .exactOptional(),
        privatePasswordLeakVerification:
          GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema.meta({
            description:
              'The private password leak verification field contains the parameters that are used to to check for leaks privately without sharing user credentials.',
          }).exactOptional(),
        riskAnalysis: GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema.meta({
          description: 'Output only. The risk analysis result for the event being assessed.',
          readOnly: true,
        }).exactOptional(),
        tokenProperties: GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema.meta({
          description: 'Output only. Properties of the provided event token.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1AssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentFirewallpolicies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentFirewallpolicies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        actions: z
          .array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema)
          .meta({
            description:
              'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
          })
          .exactOptional(),
        condition: z
          .string()
          .meta({
            description:
              'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        androidSettings: GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by Android apps.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp corresponding to the creation of this key.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable display name of this key. Modifiable by user.' })
          .exactOptional(),
        iosSettings: GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by iOS apps.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'See Creating and managing labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name for the Key in the format "projects/{project}/keys/{key}".',
          })
          .exactOptional(),
        testingOptions: GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.meta({
          description: 'Options for user acceptance testing.',
        }).exactOptional(),
        wafSettings: GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.meta({
          description: 'Settings for WAF',
        }).exactOptional(),
        webSettings: GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.meta({
          description: 'Settings for keys that can be used by websites.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentMemberships: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRelatedaccountgroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectRelatedaccountgroupmembershipsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        hashedAccountId: z
          .string()
          .meta({
            description:
              'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
