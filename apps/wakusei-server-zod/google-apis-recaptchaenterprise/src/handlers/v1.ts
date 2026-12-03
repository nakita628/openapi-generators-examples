import { os } from '@orpc/server'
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

export const getV1KeyRetrieveLegacySecretKey = os
  .route({
    method: 'GET',
    path: '/v1/{key}:retrieveLegacySecretKey',
    tags: ['projects'],
    description:
      'Returns the secret key related to the specified public key. You must use the legacy secret key only in a 3rd party integration with legacy reCAPTCHA.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      key: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1RetrieveLegacySecretKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Get some aggregated metrics for a Key. This data can be used to build dashboards.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes the specified key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates the specified key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      androidSettings: GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.exactOptional(),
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
      iosSettings: GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'See Creating and managing labels.' })
        .exactOptional(),
      testingOptions: GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.exactOptional(),
      wafSettings: GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.exactOptional(),
      webSettings: GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameAnnotate = os
  .route({
    method: 'POST',
    path: '/v1/{name}:annotate',
    tags: ['projects'],
    description:
      'Annotates a previously created Assessment to provide additional information on whether the event turned out to be authentic or fraudulent.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
      transactionEvent: GoogleCloudRecaptchaenterpriseV1TransactionEventSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1AnnotateAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameMigrate = os
  .route({
    method: 'POST',
    path: '/v1/{name}:migrate',
    tags: ['projects'],
    description:
      'Migrates an existing key from reCAPTCHA to reCAPTCHA Enterprise. Once a key is migrated, it can be used from either product. SiteVerify requests are billed as CreateAssessment calls. You must be authenticated as one of the current owners of the reCAPTCHA Site Key, and your user must have the reCAPTCHA Enterprise Admin IAM role in the destination project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAssessments = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/assessments',
    tags: ['projects'],
    description: 'Creates an Assessment of the likelihood an event is legitimate.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      accountDefenderAssessment:
        GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema.exactOptional(),
      accountVerification:
        GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema.exactOptional(),
      event: GoogleCloudRecaptchaenterpriseV1EventSchema.exactOptional(),
      firewallPolicyAssessment:
        GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema.exactOptional(),
      fraudPreventionAssessment:
        GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. The resource name for the Assessment in the format "projects/{project}/assessments/{assessment}".',
          readOnly: true,
        })
        .exactOptional(),
      privatePasswordLeakVerification:
        GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema.exactOptional(),
      riskAnalysis: GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema.exactOptional(),
      tokenProperties: GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1AssessmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentFirewallpolicies = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/firewallpolicies',
    tags: ['projects'],
    description: 'Returns the list of all firewall policies that belong to a project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentFirewallpolicies = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/firewallpolicies',
    tags: ['projects'],
    description:
      'Creates a new FirewallPolicy, specifying conditions at which reCAPTCHA Enterprise actions can be executed. A project may have a maximum of 1000 policies.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentKeys = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/keys',
    tags: ['projects'],
    description: 'Returns the list of all keys that belong to a project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentKeys = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/keys',
    tags: ['projects'],
    description: 'Creates a new reCAPTCHA Enterprise key.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      androidSettings: GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema.exactOptional(),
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
      iosSettings: GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema.exactOptional(),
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
      testingOptions: GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema.exactOptional(),
      wafSettings: GoogleCloudRecaptchaenterpriseV1WafSettingsSchema.exactOptional(),
      webSettings: GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentMemberships = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/memberships',
    tags: ['projects'],
    description: 'Get memberships in a group of related accounts.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRelatedaccountgroups = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/relatedaccountgroups',
    tags: ['projects'],
    description: 'List groups of related accounts.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectRelatedaccountgroupmembershipsSearch = os
  .route({
    method: 'POST',
    path: '/v1/{project}/relatedaccountgroupmemberships:search',
    tags: ['projects'],
    description: 'Search group memberships related to a given account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      project: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
