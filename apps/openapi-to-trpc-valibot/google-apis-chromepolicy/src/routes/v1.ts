import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
  GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
  GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
  GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1NetworkSettingSchema,
  GoogleChromePolicyVersionsV1PolicySchemaSchema,
  GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
  GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ResolveResponseSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CustomerPoliciesFilesUploadPolicyFile: t.procedure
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
        customer: v.string(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchDelete: t.procedure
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
        customer: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema),
            v.description(
              'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchModify: t.procedure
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
        customer: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema),
            v.description(
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsListGroupPriorityOrdering: t.procedure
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
        customer: v.string(),
        policyNamespace: v.optional(
          v.pipe(v.string(), v.description('The namespace of the policy type for the request.')),
        ),
        policySchema: v.optional(
          v.pipe(v.string(), v.description('The schema name of the policy for the request.')),
        ),
        policyTargetKey: v.optional(
          v.pipe(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
            v.description(
              'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering: t.procedure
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
        customer: v.string(),
        groupIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. The group IDs, in desired priority ordering.'),
          ),
        ),
        policyNamespace: v.optional(
          v.pipe(v.string(), v.description('The namespace of the policy type for the request.')),
        ),
        policySchema: v.optional(
          v.pipe(v.string(), v.description('The schema name of the policy for the request.')),
        ),
        policyTargetKey: v.optional(
          v.pipe(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
            v.description(
              'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineCertificate: t.procedure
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
        customer: v.string(),
        ceritificateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
            ),
          ),
        ),
        certificate: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The raw contents of the .PEM, .CRT, or .CER file.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
            v.description(
              'Optional. Certificate settings within the chrome.networks.certificates namespace.',
            ),
          ),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineNetwork: t.procedure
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
        customer: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Name of the new created network.')),
        ),
        settings: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
            v.description('Required. Detailed network settings.'),
          ),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveCertificate: t.procedure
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
        customer: v.string(),
        networkId: v.optional(
          v.pipe(v.string(), v.description('Required. The GUID of the certificate to remove.')),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveNetwork: t.procedure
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
        customer: v.string(),
        networkId: v.optional(
          v.pipe(v.string(), v.description('Required. The GUID of the network to remove.')),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchInherit: t.procedure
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
        customer: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema),
            v.description(
              'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchModify: t.procedure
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
        customer: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema),
            v.description(
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesResolve: t.procedure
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
        customer: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The page token used to retrieve a specific page of the request.'),
          ),
        ),
        policySchemaFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
            ),
          ),
        ),
        policyTargetKey: v.optional(
          v.pipe(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
            v.description(
              'Required. The key of the target resource on which the policies should be resolved.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ResolveResponseSchema)
    .mutation(() => {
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
    .output(GoogleChromePolicyVersionsV1PolicySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPolicySchemas: t.procedure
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
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
