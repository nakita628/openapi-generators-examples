import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AclListCollectionOutputSchema,
  ActivityCollectionOutputSchema,
  AutonomousSystemOutputSchema,
  AutonomousSystemPrefixOutputSchema,
  AutonomousSystemPrefixesOutputSchema,
  AutonomousSystemRegistryOutputSchema,
  AutonomousSystemStatusOutputSchema,
  BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  BodyDeleteTokenV1OriginTokenDeleteSchema,
  BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  BodyUpdateConfigurationOriginV1OriginPutSchema,
  DatacenterOutputSchema,
  DatacenterPrefixOutputSchema,
  DatacenterPrefixesOutputSchema,
  DatasetTypeCollectionOutputSchema,
  DatasetTypeOutputSchema,
  DeviceOutputSchema,
  FamilyOutputSchema,
  GeoIPCollectionOutputSchema,
  GeoIPOutputSchema,
  IPAssessmentCollectionOutputSchema,
  IPAssessmentOutputSchema,
  IPListCollectionOutputSchema,
  IPListOutputSchema,
  IPLogCollectionOutputSchema,
  IPLogOutputSchema,
  OSOutputSchema,
  OriginAddressStatusCollectionOutputSchema,
  OriginClientAnalysisCollectionOutputSchema,
  OriginCollectionOutputSchema,
  OriginCookieIdStatusCollectionOutputSchema,
  OriginOutputSchema,
  OriginScriptsOutputSchema,
  OriginStatusDetailsCollectionOutputSchema,
  OriginStatusDetailsOutputSchema,
  OriginStatusOutputSchema,
  OriginTokenCollectionOutputSchema,
  OriginTokenInputSchema,
  OriginTokenOutputSchema,
  OriginTrafficAnalysisCollectionOutputSchema,
  PrivateAclGroupListCollectionOutputSchema,
  PrivateAclGroupListOutputSchema,
  PrivateAclListCollectionOutputSchema,
  PublicAclGroupListCollectionOutputSchema,
  PublicAclGroupListOutputSchema,
  SourceCollectionOutputSchema,
  SourceTimeRangeOutputSchema,
  TokenOutputSchema,
  TypeOutputSchema,
  UACollectionOutputSchema,
  UAOutputSchema,
  V1ModelsSourceSourceOutputSchema,
  VendorOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AllowlistPrivate: t.procedure
    .input(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAll: t.procedure
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateIpAddress: t.procedure
    .input(z.object({ address: z.union([z.ipv4(), z.ipv6()]) }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistId: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      z.object({
        allowlist_id: z.uuid(),
        description: z
          .string()
          .meta({ description: 'The human readable full description of the list' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the list' }).exactOptional(),
        tags: z
          .array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
          .meta({ description: 'The list of tags to associate with the list' })
          .exactOptional(),
        ttl: z
          .int()
          .meta({
            description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistId: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      z.object({
        allowlist_id: z.uuid(),
        append: z
          .array(z.string())
          .meta({ description: 'The name of the resources to append to the allowlist' })
          .exactOptional(),
        remove: z
          .array(z.string())
          .meta({ description: 'The name of the resources to remove from the allowlist' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdOrigin: t.procedure
    .input(
      z.object({
        allowlist_id: z.uuid(),
        origin: z
          .url()
          .min(1)
          .max(2083)
          .meta({ description: 'The protocol and domain of the origin to change the status' }),
        status: z
          .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
          .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAll: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicIpAddress: t.procedure
    .input(z.object({ address: z.union([z.ipv4(), z.ipv6()]) }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwned: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwnedResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllowlistId: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistId: t.procedure
    .input(
      z.object({
        allowlist_id: z.uuid(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPublicAllowlistId: t.procedure
    .input(z.object({ allowlist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistIdOrigin: t.procedure
    .input(
      z.object({
        allowlist_id: z.uuid(),
        origin: z
          .url()
          .min(1)
          .max(2083)
          .meta({ description: 'The protocol and domain of the origin to change the status' }),
        status: z
          .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
          .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnIpIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(AutonomousSystemPrefixOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsnPrefix: t.procedure
    .input(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema)
    .output(AutonomousSystemPrefixOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryAll: t.procedure
    .output(z.array(AutonomousSystemRegistryOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryCode: t.procedure
    .input(z.object({ code: z.enum(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }))
    .output(AutonomousSystemRegistryOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusAll: t.procedure.output(z.array(AutonomousSystemStatusOutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AsnStatusCode: t.procedure
    .input(z.object({ code: z.enum(['assigned', 'reserved', 'available', 'allocated']) }))
    .output(AutonomousSystemStatusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumber: t.procedure
    .input(z.object({ number: z.int() }))
    .output(AutonomousSystemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumberPrefixes: t.procedure
    .input(z.object({ number: z.int() }))
    .output(AutonomousSystemPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIp: t.procedure
    .input(
      z
        .array(z.string())
        .min(1)
        .max(500)
        .refine((val) => new Set(val).size === val.length),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIpCsv: t.procedure
    .input(
      z.object({
        strict_parse: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssessIpIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(IPAssessmentOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterIpIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(DatacenterPrefixOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatacenterPrefix: t.procedure
    .input(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema)
    .output(DatacenterPrefixOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterId: t.procedure
    .input(z.object({ datacenter_id: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(DatacenterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterIdPrefixes: t.procedure
    .input(z.object({ datacenter_id: z.string() }))
    .output(DatacenterPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetIp: t.procedure.output(DatasetTypeCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DatasetIpName: t.procedure
    .input(z.object({ name: z.string().regex(/^([A-Z0-9\_]+)$/) }))
    .output(DatasetTypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DenylistPrivate: t.procedure
    .input(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAll: t.procedure
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAllResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateIpAddress: t.procedure
    .input(z.object({ address: z.union([z.ipv4(), z.ipv6()]) }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistId: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistId: t.procedure
    .input(
      z.object({
        denylist_id: z.uuid(),
        description: z
          .string()
          .meta({ description: 'The human readable full description of the list' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the list' }).exactOptional(),
        tags: z
          .array(z.string().regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))
          .meta({ description: 'The list of tags to associate with the list' })
          .exactOptional(),
        ttl: z
          .int()
          .meta({
            description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistId: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistIdContent: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      z.object({
        denylist_id: z.uuid(),
        append: z
          .array(z.string())
          .meta({ description: 'The name of the resources to append to the denylist' })
          .exactOptional(),
        remove: z
          .array(z.string())
          .meta({ description: 'The name of the resources to remove from the denylist' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistIdContent: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdOrigin: t.procedure
    .input(
      z.object({
        denylist_id: z.uuid(),
        origin: z
          .url()
          .min(1)
          .max(2083)
          .meta({ description: 'The protocol and domain of the origin to change the status' }),
        status: z
          .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
          .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicAll: t.procedure.output(PublicAclGroupListCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistPublicAllResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicIpAddress: t.procedure
    .input(z.object({ address: z.union([z.ipv4(), z.ipv6()]) }))
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwned: t.procedure
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwnedResourceType: t.procedure
    .input(
      z.object({
        resource_type: z.enum(['cidr', 'country', 'continent', 'as', 'datacenter', 'useragent']),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicDenylistId: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistId: t.procedure
    .input(
      z.object({
        denylist_id: z.uuid(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the list. ACTIVE or INACTIVE' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPublicDenylistId: t.procedure
    .input(z.object({ denylist_id: z.uuid() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistIdOrigin: t.procedure
    .input(
      z.object({
        denylist_id: z.uuid(),
        origin: z
          .url()
          .min(1)
          .max(2083)
          .meta({ description: 'The protocol and domain of the origin to change the status' }),
        status: z
          .enum(['ACTIVE', 'INACTIVE', 'DELETED'])
          .meta({ description: 'The status of the list. ACTIVE, INACTIVE, DELETED' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistReportedIp: t.procedure
    .input(
      z.object({
        dataset: z
          .string()
          .regex(/^([A-Z0-9\_]+)$/)
          .meta({
            description:
              'The dataset list type to filter for. Must be uppercase, numbers and underscore',
          })
          .exactOptional(),
        reported_before: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
          })
          .exactOptional(),
        reported_after: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
          })
          .exactOptional(),
        expires_before: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          })
          .exactOptional(),
        expires_after: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
          })
          .exactOptional(),
        greater_than: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
          })
          .exactOptional(),
        less_than: z
          .int()
          .meta({
            description:
              'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
          })
          .exactOptional(),
        ip_protocol_version: z
          .enum(['ALL', 'IPV4', 'IPV6'])
          .default('ALL')
          .meta({
            description:
              'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
          })
          .exactOptional(),
        output_format: z
          .enum(['JSON', 'CSV', 'AWS-WAF'])
          .default('JSON')
          .meta({ description: 'The output format of the datasets.' })
          .exactOptional(),
      }),
    )
    .output(IPListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpAll: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistReportedIpIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(IPListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Geo: t.procedure
    .input(
      z
        .array(z.string())
        .min(1)
        .max(500)
        .refine((val) => new Set(val).size === val.length),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GeoCsv: t.procedure
    .input(
      z.object({
        strict_parse: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GeoIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(GeoIPOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIdLogchangeId: t.procedure
    .input(z.object({ logchange_id: z.int() }))
    .output(IPLogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIpAddress: t.procedure
    .input(
      z.object({
        ip_address: z.string().meta({ description: 'The IPv4 or IPv6 address to asses the risk' }),
        dataset: z
          .string()
          .regex(/^([A-Z0-9\_]+)$/)
          .meta({ description: 'The name of the dataset to restrict the query' })
          .exactOptional(),
        logged_after: z
          .int()
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
          })
          .exactOptional(),
      }),
    )
    .output(IPLogCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Origin: t.procedure
    .input(z.object({ query: z.string().meta({ description: 'The origin site to query' }) }))
    .output(OriginOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Origin: t.procedure
    .input(BodyUpdateConfigurationOriginV1OriginPutSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAddresses: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        page: z.int().default(1).meta({ description: 'The page to be returned' }).exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    )
    .output(OriginAddressStatusCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAll: t.procedure.output(OriginCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OriginClientAnalysis: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        interval: z
          .literal('HOURLY')
          .meta({ description: 'The data inteval to aggregate the result dataset' }),
        from_timestamp: z
          .int()
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
        to_timestamp: z
          .int()
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          })
          .exactOptional(),
      }),
    )
    .output(OriginClientAnalysisCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginCookies: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        page: z.int().default(1).meta({ description: 'The page to be returned' }).exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    )
    .output(OriginCookieIdStatusCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginScripts: t.procedure
    .input(z.object({ query: z.string().meta({ description: 'The origin site to query' }) }))
    .output(OriginScriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginStatus: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        address: z
          .union([z.ipv4(), z.ipv6()])
          .meta({ description: 'The IP address to query the status' })
          .exactOptional(),
        cookie_id: z
          .uuid()
          .meta({ description: 'The cookie id to query the status' })
          .exactOptional(),
      }),
    )
    .output(OriginStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetailStatusId: t.procedure
    .input(
      z.object({
        status_id: z
          .enum(['pass', 'block', 'challenge', 'bypass', 'ignore'])
          .meta({ description: 'The status id to query the details' }),
      }),
    )
    .output(OriginStatusDetailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetails: t.procedure
    .output(OriginStatusDetailsCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTrafficAnalysis: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The origin site to query' }),
        interval: z
          .literal('HOURLY')
          .meta({ description: 'The data inteval to aggregate the result dataset' }),
        from_timestamp: z
          .int()
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
        to_timestamp: z
          .int()
          .meta({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
          })
          .exactOptional(),
      }),
    )
    .output(OriginTrafficAnalysisCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginToken: t.procedure
    .input(BodyQueryOriginTokenInfoV1OriginTokenPostSchema)
    .output(OriginTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OriginToken: t.procedure
    .input(BodyDeleteTokenV1OriginTokenDeleteSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTokenAll: t.procedure.output(OriginTokenCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1OriginTokenDisable: t.procedure
    .input(BodyDisableOriginTokenV1OriginTokenDisablePutSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OriginTokenEnable: t.procedure
    .input(BodyEnableOriginTokenV1OriginTokenEnablePutSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginTokenNew: t.procedure
    .input(OriginTokenInputSchema)
    .output(OriginTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIp: t.procedure.output(SourceCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SourceIpSource: t.procedure
    .input(z.object({ source: z.string().regex(/^([A-Z0-9\_]+)$/) }))
    .output(V1ModelsSourceSourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIpSourceRangeTimeRange: t.procedure
    .input(
      z.object({
        source: z.string().regex(/^([A-Z0-9\_]+)$/),
        time_range: z.enum(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
      }),
    )
    .output(SourceTimeRangeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Token: t.procedure.output(TokenOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TokenActivity: t.procedure
    .input(
      z.object({
        page: z.int().default(1).meta({ description: 'The page to be returned' }).exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({ description: 'The number of items per page' })
          .exactOptional(),
      }),
    )
    .output(ActivityCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ua: t.procedure
    .input(
      z
        .array(z.string())
        .min(1)
        .max(100)
        .refine((val) => new Set(val).size === val.length),
    )
    .output(UACollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UaCsv: t.procedure.output(UACollectionOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UaDeviceCode: t.procedure
    .input(z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(DeviceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaFamilyCode: t.procedure
    .input(z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(FamilyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaOsCode: t.procedure
    .input(z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(OSOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaTypeCode: t.procedure
    .input(z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(TypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaVendorCode: t.procedure
    .input(z.object({ code: z.string().regex(/^[A-Z0-9_]+/) }))
    .output(VendorOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaUserAgentUrlencoded: t.procedure
    .input(z.object({ user_agent_urlencoded: z.string() }))
    .output(UAOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
