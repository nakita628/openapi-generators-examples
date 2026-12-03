import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChangeSchema,
  ChangesListResponseSchema,
  DnsKeySchema,
  DnsKeysListResponseSchema,
  GoogleIamV1GetPolicyOptionsSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  ManagedZoneCloudLoggingConfigSchema,
  ManagedZoneDnsSecConfigSchema,
  ManagedZoneForwardingConfigSchema,
  ManagedZoneOperationsListResponseSchema,
  ManagedZonePeeringConfigSchema,
  ManagedZonePrivateVisibilityConfigSchema,
  ManagedZoneReverseLookupConfigSchema,
  ManagedZoneSchema,
  ManagedZoneServiceDirectoryConfigSchema,
  ManagedZonesListResponseSchema,
  OperationSchema,
  PoliciesListResponseSchema,
  PoliciesPatchResponseSchema,
  PoliciesUpdateResponseSchema,
  PolicyAlternativeNameServerConfigSchema,
  PolicyNetworkSchema,
  PolicySchema,
  ProjectSchema,
  RRSetRoutingPolicySchema,
  ResourceRecordSetSchema,
  ResourceRecordSetsListResponseSchema,
  ResponsePoliciesListResponseSchema,
  ResponsePoliciesPatchResponseSchema,
  ResponsePoliciesUpdateResponseSchema,
  ResponsePolicyGKEClusterSchema,
  ResponsePolicyNetworkSchema,
  ResponsePolicyRuleLocalDataSchema,
  ResponsePolicyRuleSchema,
  ResponsePolicyRulesListResponseSchema,
  ResponsePolicyRulesPatchResponseSchema,
  ResponsePolicyRulesUpdateResponseSchema,
  ResponsePolicySchema,
} from '../components'

const t = initTRPC.create()

export const dnsRouter = t.router({
  getDnsV2ProjectsProjectLocationsLocation: t.procedure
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
        location: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        location: z.string(),
        dnsName: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ManagedZonesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        location: z.string(),
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.meta({
          description: 'DNSSEC configuration.',
        }).exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.meta({
          description:
            'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.meta({
          description:
            'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        }).exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.meta({
          description:
            'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        }).exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.meta({
          description:
            'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        }).exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.meta({
          description:
            'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        }).exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
      }),
    )
    .output(ManagedZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(ManagedZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.meta({
          description: 'DNSSEC configuration.',
        }).exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.meta({
          description:
            'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.meta({
          description:
            'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        }).exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.meta({
          description:
            'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        }).exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.meta({
          description:
            'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        }).exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.meta({
          description:
            'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        }).exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.meta({
          description: 'DNSSEC configuration.',
        }).exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.meta({
          description:
            'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.meta({
          description:
            'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        }).exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.meta({
          description:
            'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        }).exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.meta({
          description:
            'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        }).exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.meta({
          description:
            'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        }).exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortBy: z.literal('CHANGE_SEQUENCE').exactOptional(),
        sortOrder: z.string().exactOptional(),
      }),
    )
    .output(ChangesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
        additions: z
          .array(ResourceRecordSetSchema)
          .meta({ description: 'Which ResourceRecordSets to add?' })
          .exactOptional(),
        deletions: z
          .array(ResourceRecordSetSchema)
          .meta({
            description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        isServing: z
          .boolean()
          .meta({ description: 'If the DNS queries for the zone will be served.' })
          .exactOptional(),
        kind: z.string().default('dns#change').exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
          })
          .exactOptional(),
        status: z
          .enum(['PENDING', 'DONE'])
          .meta({
            description:
              'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
          })
          .exactOptional(),
      }),
    )
    .output(ChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        changeId: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(ChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        digestType: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(DnsKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        dnsKeyId: z.string(),
        clientOperationId: z.string().exactOptional(),
        digestType: z.string().exactOptional(),
      }),
    )
    .output(DnsKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortBy: z.enum(['START_TIME', 'ID']).exactOptional(),
      }),
    )
    .output(ManagedZoneOperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        operation: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        maxResults: z.int().exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ResourceRecordSetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        clientOperationId: z.string().exactOptional(),
        kind: z.string().default('dns#resourceRecordSet').exactOptional(),
        name: z.string().meta({ description: 'For example, www.example.com.' }).exactOptional(),
        routingPolicy: RRSetRoutingPolicySchema.meta({
          description:
            'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
        }).exactOptional(),
        rrdatas: z
          .array(z.string())
          .meta({
            description:
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
          })
          .exactOptional(),
        signatureRrdatas: z
          .array(z.string())
          .meta({ description: 'As defined in RFC 4034 (section 3.2).' })
          .exactOptional(),
        ttl: z
          .int32()
          .meta({
            description:
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The identifier of a supported record type. See the list of Supported DNS record types.',
          })
          .exactOptional(),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(ResourceRecordSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
        clientOperationId: z.string().exactOptional(),
        kind: z.string().default('dns#resourceRecordSet').exactOptional(),
        routingPolicy: RRSetRoutingPolicySchema.meta({
          description:
            'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
        }).exactOptional(),
        rrdatas: z
          .array(z.string())
          .meta({
            description:
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
          })
          .exactOptional(),
        signatureRrdatas: z
          .array(z.string())
          .meta({ description: 'As defined in RFC 4034 (section 3.2).' })
          .exactOptional(),
        ttl: z
          .int32()
          .meta({
            description:
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
          })
          .exactOptional(),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        location: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        location: z.string(),
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.meta({
          description:
            'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: z.string(),
        policy: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: z.string(),
        policy: z.string(),
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.meta({
          description:
            'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
      }),
    )
    .output(PoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: z.string(),
        policy: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: z.string(),
        policy: z.string(),
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.meta({
          description:
            'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
      }),
    )
    .output(PoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        location: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ResponsePoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        location: z.string(),
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
      }),
    )
    .output(ResponsePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .output(ResponsePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
      }),
    )
    .output(ResponsePoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        clientOperationId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
      }),
    )
    .output(ResponsePoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ResponsePolicyRulesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        location: z.string(),
        responsePolicy: z.string(),
        clientOperationId: z.string().exactOptional(),
        behavior: z
          .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
          .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({
            description:
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicyRule').exactOptional(),
        localData: ResponsePolicyRuleLocalDataSchema.meta({
          description:
            'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
        }).exactOptional(),
        ruleName: z
          .string()
          .meta({
            description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponsePolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
          clientOperationId: z.string().exactOptional(),
        }),
      )
      .output(ResponsePolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
          clientOperationId: z.string().exactOptional(),
          behavior: z
            .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
            .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
            .exactOptional(),
          dnsName: z
            .string()
            .meta({
              description:
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            })
            .exactOptional(),
          kind: z.string().default('dns#responsePolicyRule').exactOptional(),
          localData: ResponsePolicyRuleLocalDataSchema.meta({
            description:
              'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
          }).exactOptional(),
          ruleName: z
            .string()
            .meta({
              description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
            })
            .exactOptional(),
        }),
      )
      .output(ResponsePolicyRulesUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
          clientOperationId: z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
          clientOperationId: z.string().exactOptional(),
          behavior: z
            .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
            .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
            .exactOptional(),
          dnsName: z
            .string()
            .meta({
              description:
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            })
            .exactOptional(),
          kind: z.string().default('dns#responsePolicyRule').exactOptional(),
          localData: ResponsePolicyRuleLocalDataSchema.meta({
            description:
              'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
          }).exactOptional(),
          ruleName: z
            .string()
            .meta({
              description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
            })
            .exactOptional(),
        }),
      )
      .output(ResponsePolicyRulesPatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDnsV2ResourceGetIamPolicy: t.procedure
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
        resource: z.string(),
        options: GoogleIamV1GetPolicyOptionsSchema.meta({
          description:
            'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        }).exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceSetIamPolicy: t.procedure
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
        resource: z.string(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceTestIamPermissions: t.procedure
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
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
