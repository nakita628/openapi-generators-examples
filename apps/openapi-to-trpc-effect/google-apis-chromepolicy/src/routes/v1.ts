import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema).annotate({
              description:
                'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema).annotate({
              description:
                'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsListGroupPriorityOrdering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          policyNamespace: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The namespace of the policy type for the request.',
            }),
          ),
          policySchema: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schema name of the policy for the request.',
            }),
          ),
          policyTargetKey: Schema.optionalKey(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
              description:
                'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Required. The group IDs, in desired priority ordering.',
            }),
          ),
          policyNamespace: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The namespace of the policy type for the request.',
            }),
          ),
          policySchema: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schema name of the policy for the request.',
            }),
          ),
          policyTargetKey: Schema.optionalKey(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
              description:
                'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          ceritificateName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
            }),
          ),
          certificate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
              description:
                'Optional. Certificate settings within the chrome.networks.certificates namespace.',
            }),
          ),
          targetResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Name of the new created network.' }),
          ),
          settings: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1NetworkSettingSchema).annotate({
              description: 'Required. Detailed network settings.',
            }),
          ),
          targetResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          networkId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The GUID of the certificate to remove.',
            }),
          ),
          targetResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          networkId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. The GUID of the network to remove.' }),
          ),
          targetResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchInherit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema).annotate({
              description:
                'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema).annotate({
              description:
                'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The page token used to retrieve a specific page of the request.',
            }),
          ),
          policySchemaFilter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
            }),
          ),
          policyTargetKey: Schema.optionalKey(
            GoogleChromePolicyVersionsV1PolicyTargetKeySchema.annotate({
              description:
                'Required. The key of the target resource on which the policies should be resolved.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1ResolveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1PolicySchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPolicySchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
