import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        customer: z.string(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchDelete: t.procedure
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
        customer: z.string(),
        requests: z
          .array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
          .meta({
            description:
              'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchModify: t.procedure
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
        customer: z.string(),
        requests: z
          .array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
          .meta({
            description:
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsListGroupPriorityOrdering: t.procedure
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
        customer: z.string(),
        policyNamespace: z
          .string()
          .meta({ description: 'The namespace of the policy type for the request.' })
          .exactOptional(),
        policySchema: z
          .string()
          .meta({ description: 'The schema name of the policy for the request.' })
          .exactOptional(),
        policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
          description:
            'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
        }).exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering: t.procedure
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
        customer: z.string(),
        groupIds: z
          .array(z.string())
          .meta({ description: 'Required. The group IDs, in desired priority ordering.' })
          .exactOptional(),
        policyNamespace: z
          .string()
          .meta({ description: 'The namespace of the policy type for the request.' })
          .exactOptional(),
        policySchema: z
          .string()
          .meta({ description: 'The schema name of the policy for the request.' })
          .exactOptional(),
        policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
          description:
            'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
        }).exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineCertificate: t.procedure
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
        customer: z.string(),
        ceritificateName: z
          .string()
          .meta({
            description:
              'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
          })
          .exactOptional(),
        certificate: z
          .string()
          .meta({ description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.' })
          .exactOptional(),
        settings: z
          .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
          .meta({
            description:
              'Optional. Certificate settings within the chrome.networks.certificates namespace.',
          })
          .exactOptional(),
        targetResource: z
          .string()
          .meta({
            description:
              'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineNetwork: t.procedure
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
        customer: z.string(),
        name: z
          .string()
          .meta({ description: 'Required. Name of the new created network.' })
          .exactOptional(),
        settings: z
          .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
          .meta({ description: 'Required. Detailed network settings.' })
          .exactOptional(),
        targetResource: z
          .string()
          .meta({
            description:
              'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveCertificate: t.procedure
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
        customer: z.string(),
        networkId: z
          .string()
          .meta({ description: 'Required. The GUID of the certificate to remove.' })
          .exactOptional(),
        targetResource: z
          .string()
          .meta({
            description:
              'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveNetwork: t.procedure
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
        customer: z.string(),
        networkId: z
          .string()
          .meta({ description: 'Required. The GUID of the network to remove.' })
          .exactOptional(),
        targetResource: z
          .string()
          .meta({
            description:
              'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchInherit: t.procedure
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
        customer: z.string(),
        requests: z
          .array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
          .meta({
            description:
              'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchModify: t.procedure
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
        customer: z.string(),
        requests: z
          .array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
          .meta({
            description:
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesResolve: t.procedure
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
        customer: z.string(),
        pageSize: z
          .int32()
          .meta({
            description:
              'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ description: 'The page token used to retrieve a specific page of the request.' })
          .exactOptional(),
        policySchemaFilter: z
          .string()
          .meta({
            description:
              'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
          })
          .exactOptional(),
        policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.meta({
          description:
            'Required. The key of the target resource on which the policies should be resolved.',
        }).exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ResolveResponseSchema)
    .mutation(() => {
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
    .output(GoogleChromePolicyVersionsV1PolicySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPolicySchemas: t.procedure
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
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
