import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        location: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        location: v.string(),
        dnsName: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ManagedZonesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        location: v.string(),
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(
          v.pipe(ManagedZoneDnsSecConfigSchema, v.description('DNSSEC configuration.')),
        ),
        forwardingConfig: v.optional(
          v.pipe(
            ManagedZoneForwardingConfigSchema,
            v.description(
              'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#managedZone'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(
          v.pipe(
            ManagedZonePeeringConfigSchema,
            v.description(
              'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            ),
          ),
        ),
        privateVisibilityConfig: v.optional(
          v.pipe(
            ManagedZonePrivateVisibilityConfigSchema,
            v.description(
              'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            ),
          ),
        ),
        reverseLookupConfig: v.optional(
          v.pipe(
            ManagedZoneReverseLookupConfigSchema,
            v.description(
              'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            ),
          ),
        ),
        serviceDirectoryConfig: v.optional(
          v.pipe(
            ManagedZoneServiceDirectoryConfigSchema,
            v.description(
              'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(ManagedZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ManagedZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(
          v.pipe(ManagedZoneDnsSecConfigSchema, v.description('DNSSEC configuration.')),
        ),
        forwardingConfig: v.optional(
          v.pipe(
            ManagedZoneForwardingConfigSchema,
            v.description(
              'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#managedZone'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(
          v.pipe(
            ManagedZonePeeringConfigSchema,
            v.description(
              'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            ),
          ),
        ),
        privateVisibilityConfig: v.optional(
          v.pipe(
            ManagedZonePrivateVisibilityConfigSchema,
            v.description(
              'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            ),
          ),
        ),
        reverseLookupConfig: v.optional(
          v.pipe(
            ManagedZoneReverseLookupConfigSchema,
            v.description(
              'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            ),
          ),
        ),
        serviceDirectoryConfig: v.optional(
          v.pipe(
            ManagedZoneServiceDirectoryConfigSchema,
            v.description(
              'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(
          v.pipe(ManagedZoneDnsSecConfigSchema, v.description('DNSSEC configuration.')),
        ),
        forwardingConfig: v.optional(
          v.pipe(
            ManagedZoneForwardingConfigSchema,
            v.description(
              'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#managedZone'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(
          v.pipe(
            ManagedZonePeeringConfigSchema,
            v.description(
              'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            ),
          ),
        ),
        privateVisibilityConfig: v.optional(
          v.pipe(
            ManagedZonePrivateVisibilityConfigSchema,
            v.description(
              'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            ),
          ),
        ),
        reverseLookupConfig: v.optional(
          v.pipe(
            ManagedZoneReverseLookupConfigSchema,
            v.description(
              'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            ),
          ),
        ),
        serviceDirectoryConfig: v.optional(
          v.pipe(
            ManagedZoneServiceDirectoryConfigSchema,
            v.description(
              'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        sortBy: v.optional(v.literal('CHANGE_SEQUENCE')),
        sortOrder: v.optional(v.string()),
      }),
    )
    .output(ChangesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
        additions: v.optional(
          v.pipe(
            v.array(ResourceRecordSetSchema),
            v.description('Which ResourceRecordSets to add?'),
          ),
        ),
        deletions: v.optional(
          v.pipe(
            v.array(ResourceRecordSetSchema),
            v.description('Which ResourceRecordSets to remove? Must match existing data exactly.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        isServing: v.optional(
          v.pipe(v.boolean(), v.description('If the DNS queries for the zone will be served.')),
        ),
        kind: v.optional(v.string(), 'dns#change'),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'DONE']),
            v.description(
              'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
            ),
          ),
        ),
      }),
    )
    .output(ChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        changeId: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        digestType: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(DnsKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        dnsKeyId: v.string(),
        clientOperationId: v.optional(v.string()),
        digestType: v.optional(v.string()),
      }),
    )
    .output(DnsKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['START_TIME', 'ID'])),
      }),
    )
    .output(ManagedZoneOperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        operation: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ResourceRecordSetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        clientOperationId: v.optional(v.string()),
        kind: v.optional(v.string(), 'dns#resourceRecordSet'),
        name: v.optional(v.pipe(v.string(), v.description('For example, www.example.com.'))),
        routingPolicy: v.optional(
          v.pipe(
            RRSetRoutingPolicySchema,
            v.description(
              'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
            ),
          ),
        ),
        rrdatas: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            ),
          ),
        ),
        signatureRrdatas: v.optional(
          v.pipe(v.array(v.string()), v.description('As defined in RFC 4034 (section 3.2).')),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of a supported record type. See the list of Supported DNS record types.',
            ),
          ),
        ),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ResourceRecordSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
        clientOperationId: v.optional(v.string()),
        kind: v.optional(v.string(), 'dns#resourceRecordSet'),
        routingPolicy: v.optional(
          v.pipe(
            RRSetRoutingPolicySchema,
            v.description(
              'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
            ),
          ),
        ),
        rrdatas: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            ),
          ),
        ),
        signatureRrdatas: v.optional(
          v.pipe(v.array(v.string()), v.description('As defined in RFC 4034 (section 3.2).')),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            ),
          ),
        ),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        location: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        location: v.string(),
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(
          v.pipe(
            PolicyAlternativeNameServerConfigSchema,
            v.description(
              'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#policy'),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: v.string(),
        policy: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: v.string(),
        policy: v.string(),
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(
          v.pipe(
            PolicyAlternativeNameServerConfigSchema,
            v.description(
              'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#policy'),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: v.string(),
        policy: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        location: v.string(),
        policy: v.string(),
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(
          v.pipe(
            PolicyAlternativeNameServerConfigSchema,
            v.description(
              'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#policy'),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        location: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ResponsePoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        location: v.string(),
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#responsePolicy'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ResponsePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#responsePolicy'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        clientOperationId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#responsePolicy'),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ResponsePolicyRulesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        location: v.string(),
        responsePolicy: v.string(),
        clientOperationId: v.optional(v.string()),
        behavior: v.optional(
          v.pipe(
            v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
            v.description('Answer this query with a behavior rather than DNS data.'),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            ),
          ),
        ),
        kind: v.optional(v.string(), 'dns#responsePolicyRule'),
        localData: v.optional(
          v.pipe(
            ResponsePolicyRuleLocalDataSchema,
            v.description(
              'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
            ),
          ),
        ),
        ruleName: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
          ),
        ),
      }),
    )
    .output(ResponsePolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
          clientOperationId: v.optional(v.string()),
        }),
      )
      .output(ResponsePolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
          clientOperationId: v.optional(v.string()),
          behavior: v.optional(
            v.pipe(
              v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
              v.description('Answer this query with a behavior rather than DNS data.'),
            ),
          ),
          dnsName: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
              ),
            ),
          ),
          kind: v.optional(v.string(), 'dns#responsePolicyRule'),
          localData: v.optional(
            v.pipe(
              ResponsePolicyRuleLocalDataSchema,
              v.description(
                'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
              ),
            ),
          ),
          ruleName: v.optional(
            v.pipe(
              v.string(),
              v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
            ),
          ),
        }),
      )
      .output(ResponsePolicyRulesUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
          clientOperationId: v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
          clientOperationId: v.optional(v.string()),
          behavior: v.optional(
            v.pipe(
              v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
              v.description('Answer this query with a behavior rather than DNS data.'),
            ),
          ),
          dnsName: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
              ),
            ),
          ),
          kind: v.optional(v.string(), 'dns#responsePolicyRule'),
          localData: v.optional(
            v.pipe(
              ResponsePolicyRuleLocalDataSchema,
              v.description(
                'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
              ),
            ),
          ),
          ruleName: v.optional(
            v.pipe(
              v.string(),
              v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
            ),
          ),
        }),
      )
      .output(ResponsePolicyRulesPatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDnsV2ResourceGetIamPolicy: t.procedure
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
        resource: v.string(),
        options: v.optional(
          v.pipe(
            GoogleIamV1GetPolicyOptionsSchema,
            v.description(
              'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceSetIamPolicy: t.procedure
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
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceTestIamPermissions: t.procedure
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
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
