import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
          project: Schema.String,
          location: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          dnsName: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedZonesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          cloudLoggingConfig: Schema.optionalKey(ManagedZoneCloudLoggingConfigSchema),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The DNS name of this managed zone, for instance "example.com.".',
            }),
          ),
          dnssecConfig: Schema.optionalKey(
            ManagedZoneDnsSecConfigSchema.annotate({ description: 'DNSSEC configuration.' }),
          ),
          forwardingConfig: Schema.optionalKey(
            ManagedZoneForwardingConfigSchema.annotate({
              description:
                'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only)',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#managedZone'))),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            }),
          ),
          nameServerSet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            }),
          ),
          nameServers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            }),
          ),
          peeringConfig: Schema.optionalKey(
            ManagedZonePeeringConfigSchema.annotate({
              description:
                'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            }),
          ),
          privateVisibilityConfig: Schema.optionalKey(
            ManagedZonePrivateVisibilityConfigSchema.annotate({
              description:
                'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            }),
          ),
          reverseLookupConfig: Schema.optionalKey(
            ManagedZoneReverseLookupConfigSchema.annotate({
              description:
                'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            }),
          ),
          serviceDirectoryConfig: Schema.optionalKey(
            ManagedZoneServiceDirectoryConfigSchema.annotate({
              description:
                'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            }),
          ),
          visibility: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          cloudLoggingConfig: Schema.optionalKey(ManagedZoneCloudLoggingConfigSchema),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The DNS name of this managed zone, for instance "example.com.".',
            }),
          ),
          dnssecConfig: Schema.optionalKey(
            ManagedZoneDnsSecConfigSchema.annotate({ description: 'DNSSEC configuration.' }),
          ),
          forwardingConfig: Schema.optionalKey(
            ManagedZoneForwardingConfigSchema.annotate({
              description:
                'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only)',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#managedZone'))),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            }),
          ),
          nameServerSet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            }),
          ),
          nameServers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            }),
          ),
          peeringConfig: Schema.optionalKey(
            ManagedZonePeeringConfigSchema.annotate({
              description:
                'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            }),
          ),
          privateVisibilityConfig: Schema.optionalKey(
            ManagedZonePrivateVisibilityConfigSchema.annotate({
              description:
                'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            }),
          ),
          reverseLookupConfig: Schema.optionalKey(
            ManagedZoneReverseLookupConfigSchema.annotate({
              description:
                'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            }),
          ),
          serviceDirectoryConfig: Schema.optionalKey(
            ManagedZoneServiceDirectoryConfigSchema.annotate({
              description:
                'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            }),
          ),
          visibility: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          cloudLoggingConfig: Schema.optionalKey(ManagedZoneCloudLoggingConfigSchema),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The DNS name of this managed zone, for instance "example.com.".',
            }),
          ),
          dnssecConfig: Schema.optionalKey(
            ManagedZoneDnsSecConfigSchema.annotate({ description: 'DNSSEC configuration.' }),
          ),
          forwardingConfig: Schema.optionalKey(
            ManagedZoneForwardingConfigSchema.annotate({
              description:
                'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only)',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#managedZone'))),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            }),
          ),
          nameServerSet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            }),
          ),
          nameServers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            }),
          ),
          peeringConfig: Schema.optionalKey(
            ManagedZonePeeringConfigSchema.annotate({
              description:
                'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
            }),
          ),
          privateVisibilityConfig: Schema.optionalKey(
            ManagedZonePrivateVisibilityConfigSchema.annotate({
              description:
                'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
            }),
          ),
          reverseLookupConfig: Schema.optionalKey(
            ManagedZoneReverseLookupConfigSchema.annotate({
              description:
                'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
            }),
          ),
          serviceDirectoryConfig: Schema.optionalKey(
            ManagedZoneServiceDirectoryConfigSchema.annotate({
              description:
                'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
            }),
          ),
          visibility: Schema.optionalKey(
            Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
              description:
                "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literal('CHANGE_SEQUENCE')),
          sortOrder: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          additions: Schema.optionalKey(
            Schema.Array(ResourceRecordSetSchema).annotate({
              description: 'Which ResourceRecordSets to add?',
            }),
          ),
          deletions: Schema.optionalKey(
            Schema.Array(ResourceRecordSetSchema).annotate({
              description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          isServing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the DNS queries for the zone will be served.',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#change'))),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['PENDING', 'DONE']).annotate({
              description:
                'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          changeId: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          digestType: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsKeysListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          dnsKeyId: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          digestType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['START_TIME', 'ID'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedZoneOperationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          operation: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRecordSetsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#resourceRecordSet')),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'For example, www.example.com.' }),
          ),
          routingPolicy: Schema.optionalKey(
            RRSetRoutingPolicySchema.annotate({
              description:
                'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
            }),
          ),
          rrdatas: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            }),
          ),
          signatureRrdatas: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'As defined in RFC 4034 (section 3.2).',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of a supported record type. See the list of Supported DNS record types.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRecordSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          name: Schema.String,
          type: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRecordSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          name: Schema.String,
          type: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          managedZone: Schema.String,
          name: Schema.String,
          type: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#resourceRecordSet')),
          ),
          routingPolicy: Schema.optionalKey(
            RRSetRoutingPolicySchema.annotate({
              description:
                'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
            }),
          ),
          rrdatas: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            }),
          ),
          signatureRrdatas: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'As defined in RFC 4034 (section 3.2).',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRecordSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoliciesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          alternativeNameServerConfig: Schema.optionalKey(
            PolicyAlternativeNameServerConfigSchema.annotate({
              description:
                'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            }),
          ),
          enableInboundForwarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            }),
          ),
          enableLogging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#policy'))),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-assigned name for this policy.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(PolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          policy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          policy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          alternativeNameServerConfig: Schema.optionalKey(
            PolicyAlternativeNameServerConfigSchema.annotate({
              description:
                'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            }),
          ),
          enableInboundForwarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            }),
          ),
          enableLogging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#policy'))),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-assigned name for this policy.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(PolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoliciesUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          policy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          policy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          alternativeNameServerConfig: Schema.optionalKey(
            PolicyAlternativeNameServerConfigSchema.annotate({
              description:
                'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            }),
          ),
          enableInboundForwarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            }),
          ),
          enableLogging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dns#policy'))),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-assigned name for this policy.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(PolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoliciesPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePoliciesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-provided description for this Response Policy.',
            }),
          ),
          gkeClusters: Schema.optionalKey(
            Schema.Array(ResponsePolicyGKEClusterSchema).annotate({
              description:
                'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#responsePolicy')),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(ResponsePolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
          responsePolicyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User assigned name for this Response Policy.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-provided description for this Response Policy.',
            }),
          ),
          gkeClusters: Schema.optionalKey(
            Schema.Array(ResponsePolicyGKEClusterSchema).annotate({
              description:
                'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#responsePolicy')),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(ResponsePolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
          responsePolicyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User assigned name for this Response Policy.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePoliciesUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-provided description for this Response Policy.',
            }),
          ),
          gkeClusters: Schema.optionalKey(
            Schema.Array(ResponsePolicyGKEClusterSchema).annotate({
              description:
                'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the resource; defined by the server (output only).',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#responsePolicy')),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ description: 'User labels.' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(ResponsePolicyNetworkSchema).annotate({
              description:
                'List of network names specifying networks to which this policy is applied.',
            }),
          ),
          responsePolicyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User assigned name for this Response Policy.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePoliciesPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePolicyRulesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
          project: Schema.String,
          location: Schema.String,
          responsePolicy: Schema.String,
          clientOperationId: Schema.optionalKey(Schema.String),
          behavior: Schema.optionalKey(
            Schema.Literals(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']).annotate({
              description: 'Answer this query with a behavior rather than DNS data.',
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyRule')),
          ),
          localData: Schema.optionalKey(
            ResponsePolicyRuleLocalDataSchema.annotate({
              description:
                'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
            }),
          ),
          ruleName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsePolicyRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
            project: Schema.String,
            location: Schema.String,
            responsePolicy: Schema.String,
            responsePolicyRule: Schema.String,
            clientOperationId: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ResponsePolicyRuleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
            project: Schema.String,
            location: Schema.String,
            responsePolicy: Schema.String,
            responsePolicyRule: Schema.String,
            clientOperationId: Schema.optionalKey(Schema.String),
            behavior: Schema.optionalKey(
              Schema.Literals(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']).annotate({
                description: 'Answer this query with a behavior rather than DNS data.',
              }),
            ),
            dnsName: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyRule')),
            ),
            localData: Schema.optionalKey(
              ResponsePolicyRuleLocalDataSchema.annotate({
                description:
                  'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
              }),
            ),
            ruleName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ResponsePolicyRulesUpdateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
            project: Schema.String,
            location: Schema.String,
            responsePolicy: Schema.String,
            responsePolicyRule: Schema.String,
            clientOperationId: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
            project: Schema.String,
            location: Schema.String,
            responsePolicy: Schema.String,
            responsePolicyRule: Schema.String,
            clientOperationId: Schema.optionalKey(Schema.String),
            behavior: Schema.optionalKey(
              Schema.Literals(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']).annotate({
                description: 'Answer this query with a behavior rather than DNS data.',
              }),
            ),
            dnsName: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('dns#responsePolicyRule')),
            ),
            localData: Schema.optionalKey(
              ResponsePolicyRuleLocalDataSchema.annotate({
                description:
                  'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
              }),
            ),
            ruleName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ResponsePolicyRulesPatchResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDnsV2ResourceGetIamPolicy: t.procedure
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
          resource: Schema.String,
          options: Schema.optionalKey(
            GoogleIamV1GetPolicyOptionsSchema.annotate({
              description:
                'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceSetIamPolicy: t.procedure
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
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceTestIamPermissions: t.procedure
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
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
