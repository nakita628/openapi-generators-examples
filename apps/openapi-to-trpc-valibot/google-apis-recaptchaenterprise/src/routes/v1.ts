import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.string(),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        androidSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
            v.description('Settings for keys that can be used by Android apps.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp corresponding to the creation of this key.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable display name of this key. Modifiable by user.'),
          ),
        ),
        iosSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
            v.description('Settings for keys that can be used by iOS apps.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('See Creating and managing labels.'),
          ),
        ),
        testingOptions: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
            v.description('Options for user acceptance testing.'),
          ),
        ),
        wafSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
            v.description('Settings for WAF'),
          ),
        ),
        webSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
            v.description('Settings for keys that can be used by websites.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAnnotate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        annotation: v.optional(
          v.pipe(
            v.picklist([
              'ANNOTATION_UNSPECIFIED',
              'LEGITIMATE',
              'FRAUDULENT',
              'PASSWORD_CORRECT',
              'PASSWORD_INCORRECT',
            ]),
            v.description(
              'Optional. The annotation that will be assigned to the Event. This field can be left empty to provide reasons that apply to an event without concluding whether the event is legitimate or fraudulent.',
            ),
          ),
        ),
        hashedAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Unique stable hashed user identifier to apply to the assessment. This is an alternative to setting the hashed_account_id in CreateAssessment, for example when the account identifier is not yet known in the initial request. It is recommended that the identifier is hashed using hmac-sha256 with stable secret.',
            ),
          ),
        ),
        reasons: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'Optional. Optional reasons for the annotation that will be assigned to the Event.',
            ),
          ),
        ),
        transactionEvent: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1TransactionEventSchema,
            v.description(
              'Optional. If the assessment is part of a payment transaction, provide details on payment lifecycle events that occur in the transaction.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMigrate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        skipBillingCheck: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. If true, skips the billing check. A reCAPTCHA Enterprise key or migrated key behaves differently than a reCAPTCHA (non-Enterprise version) key when you reach a quota limit (see https://cloud.google.com/recaptcha-enterprise/quotas#quota_limit). To avoid any disruption of your usage, we check that a billing account is present. If your usage of reCAPTCHA is under the free quota, you can safely skip the billing check and proceed with the migration. See https://cloud.google.com/recaptcha-enterprise/docs/billing-information.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAssessments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountDefenderAssessment: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
            v.description(
              'Assessment returned by account defender when a hashed_account_id is provided.',
            ),
          ),
        ),
        accountVerification: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
            v.description(
              'Account verification information for identity verification. The assessment event must include a token and site key to use this feature.',
            ),
          ),
        ),
        event: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1EventSchema,
            v.description('The event being assessed.'),
          ),
        ),
        firewallPolicyAssessment: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
            v.description(
              'Assessment returned when firewall policies belonging to the project are evaluated using the field firewall_policy_evaluation.',
            ),
          ),
        ),
        fraudPreventionAssessment: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
            v.description(
              'Assessment returned by Fraud Prevention when TransactionData is provided.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        privatePasswordLeakVerification: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
            v.description(
              'The private password leak verification field contains the parameters that are used to to check for leaks privately without sharing user credentials.',
            ),
          ),
        ),
        riskAnalysis: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema,
            v.description('Output only. The risk analysis result for the event being assessed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tokenProperties: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema,
            v.description('Output only. Properties of the provided event token.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1AssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentFirewallpolicies: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentFirewallpolicies: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        actions: v.optional(
          v.pipe(
            v.array(GoogleCloudRecaptchaenterpriseV1FirewallActionSchema),
            v.description(
              'The actions that the caller should take regarding user access. There should be at most one terminal action. A terminal action is any action that forces a response, such as AllowAction, BlockAction or SubstituteAction. Zero or more non-terminal actions such as SetHeader might be specified. A single policy can contain up to 16 actions.',
            ),
          ),
        ),
        condition: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A CEL (Common Expression Language) conditional expression that specifies if this policy applies to an incoming user request. If this condition evaluates to true and the requested path matched the path pattern, the associated actions should be executed by the caller. The condition string is checked for CEL syntax correctness on creation. For more information, see the [CEL spec](https://github.com/google/cel-spec) and its [language definition](https://github.com/google/cel-spec/blob/master/doc/langdef.md). A condition has a max length of 500 characters.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of what this policy aims to achieve, for convenience purposes. The description can at most include 256 UTF-8 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name for the FirewallPolicy in the format "projects/{project}/firewallpolicies/{firewallpolicy}".',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The path for which this policy applies, specified as a glob pattern. For more information on glob, see the [manual page](https://man7.org/linux/man-pages/man7/glob.7.html). A path has a max length of 200 characters.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentKeys: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeys: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        androidSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
            v.description('Settings for keys that can be used by Android apps.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp corresponding to the creation of this key.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable display name of this key. Modifiable by user.'),
          ),
        ),
        iosSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
            v.description('Settings for keys that can be used by iOS apps.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('See Creating and managing labels.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name for the Key in the format "projects/{project}/keys/{key}".',
            ),
          ),
        ),
        testingOptions: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
            v.description('Options for user acceptance testing.'),
          ),
        ),
        wafSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
            v.description('Settings for WAF'),
          ),
        ),
        webSettings: v.optional(
          v.pipe(
            GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
            v.description('Settings for keys that can be used by websites.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentMemberships: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRelatedaccountgroups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectRelatedaccountgroupmembershipsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        project: v.string(),
        hashedAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The unique stable hashed user identifier we should search connections to. The identifier should correspond to a `hashed_account_id` provided in a previous `CreateAssessment` or `AnnotateAssessment` call.',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The maximum number of groups to return. The service might return fewer than this value. If unspecified, at most 50 groups are returned. The maximum value is 1000; values above 1000 are coerced to 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A page token, received from a previous `SearchRelatedAccountGroupMemberships` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchRelatedAccountGroupMemberships` must match the call that provided the page token.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
