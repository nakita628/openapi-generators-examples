import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    )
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateIpAddress: t.procedure
    .input(
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    )
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The human readable full description of the list')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the list'))),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
            v.description('The list of tags to associate with the list'),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        append: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The name of the resources to append to the allowlist'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The name of the resources to remove from the allowlist'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdOrigin: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        origin: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          v.description('The protocol and domain of the origin to change the status'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
          v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
        ),
      }),
    )
    .output(v.any())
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicIpAddress: t.procedure
    .input(
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    )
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description('The status of the list. ACTIVE or INACTIVE'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPublicAllowlistId: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistIdOrigin: t.procedure
    .input(
      v.object({
        allowlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        origin: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          v.description('The protocol and domain of the origin to change the status'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
          v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnIpIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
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
    .output(v.array(AutonomousSystemRegistryOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryCode: t.procedure
    .input(
      v.object({ code: v.picklist(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']) }),
    )
    .output(AutonomousSystemRegistryOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusAll: t.procedure.output(v.array(AutonomousSystemStatusOutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AsnStatusCode: t.procedure
    .input(v.object({ code: v.picklist(['assigned', 'reserved', 'available', 'allocated']) }))
    .output(AutonomousSystemStatusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumber: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .output(AutonomousSystemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumberPrefixes: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .output(AutonomousSystemPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIp: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(500),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIpCsv: t.procedure
    .input(
      v.object({
        strict_parse: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
        ),
      }),
    )
    .output(IPAssessmentCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssessIpIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(IPAssessmentOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterIpIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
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
    .input(v.object({ datacenter_id: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(DatacenterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterIdPrefixes: t.procedure
    .input(v.object({ datacenter_id: v.string() }))
    .output(DatacenterPrefixesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetIp: t.procedure.output(DatasetTypeCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DatasetIpName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) }))
    .output(DatasetTypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DenylistPrivate: t.procedure
    .input(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    )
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PrivateAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateIpAddress: t.procedure
    .input(
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    )
    .output(AclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrivateAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The human readable full description of the list')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the list'))),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
            v.description('The list of tags to associate with the list'),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrivateAclListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        append: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The name of the resources to append to the denylist'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The name of the resources to remove from the denylist'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdOrigin: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        origin: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          v.description('The protocol and domain of the origin to change the status'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
          v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicAll: t.procedure.output(PublicAclGroupListCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistPublicAllResourceType: t.procedure
    .input(
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicIpAddress: t.procedure
    .input(
      v.object({ address: v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]) }),
    )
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
      v.object({
        resource_type: v.picklist([
          'cidr',
          'country',
          'continent',
          'as',
          'datacenter',
          'useragent',
        ]),
      }),
    )
    .output(PublicAclGroupListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PublicAclGroupListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description('The status of the list. ACTIVE or INACTIVE'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPublicDenylistId: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistIdOrigin: t.procedure
    .input(
      v.object({
        denylist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        origin: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
          v.description('The protocol and domain of the origin to change the status'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
          v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistReportedIp: t.procedure
    .input(
      v.object({
        dataset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
            v.description(
              'The dataset list type to filter for. Must be uppercase, numbers and underscore',
            ),
          ),
        ),
        reported_before: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
            ),
          ),
        ),
        reported_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
            ),
          ),
        ),
        expires_before: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            ),
          ),
        ),
        expires_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            ),
          ),
        ),
        greater_than: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
            ),
          ),
        ),
        less_than: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
            ),
          ),
        ),
        ip_protocol_version: v.pipe(
          v.optional(v.picklist(['ALL', 'IPV4', 'IPV6']), 'ALL'),
          v.description(
            'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
          ),
        ),
        output_format: v.pipe(
          v.optional(v.picklist(['JSON', 'CSV', 'AWS-WAF']), 'JSON'),
          v.description('The output format of the datasets.'),
        ),
      }),
    )
    .output(IPListCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpAll: t.procedure.output(v.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DenylistReportedIpIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(IPListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Geo: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(500),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GeoCsv: t.procedure
    .input(
      v.object({
        strict_parse: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          ),
        ),
      }),
    )
    .output(GeoIPCollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GeoIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(GeoIPOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIdLogchangeId: t.procedure
    .input(v.object({ logchange_id: v.pipe(v.number(), v.integer()) }))
    .output(IPLogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIpAddress: t.procedure
    .input(
      v.object({
        ip_address: v.pipe(v.string(), v.description('The IPv4 or IPv6 address to asses the risk')),
        dataset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
            v.description('The name of the dataset to restrict the query'),
          ),
        ),
        logged_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
            ),
          ),
        ),
      }),
    )
    .output(IPLogCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Origin: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }))
    .output(OriginOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Origin: t.procedure
    .input(BodyUpdateConfigurationOriginV1OriginPutSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAddresses: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page to be returned'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description('The number of items per page'),
        ),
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
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        interval: v.pipe(
          v.literal('HOURLY'),
          v.description('The data inteval to aggregate the result dataset'),
        ),
        from_timestamp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        ),
        to_timestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            ),
          ),
        ),
      }),
    )
    .output(OriginClientAnalysisCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginCookies: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page to be returned'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description('The number of items per page'),
        ),
      }),
    )
    .output(OriginCookieIdStatusCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginScripts: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.description('The origin site to query')) }))
    .output(OriginScriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginStatus: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        address: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
            v.description('The IP address to query the status'),
          ),
        ),
        cookie_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The cookie id to query the status'),
          ),
        ),
      }),
    )
    .output(OriginStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetailStatusId: t.procedure
    .input(
      v.object({
        status_id: v.pipe(
          v.picklist(['pass', 'block', 'challenge', 'bypass', 'ignore']),
          v.description('The status id to query the details'),
        ),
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
      v.object({
        query: v.pipe(v.string(), v.description('The origin site to query')),
        interval: v.pipe(
          v.literal('HOURLY'),
          v.description('The data inteval to aggregate the result dataset'),
        ),
        from_timestamp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          ),
        ),
        to_timestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            ),
          ),
        ),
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
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTokenAll: t.procedure.output(OriginTokenCollectionOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1OriginTokenDisable: t.procedure
    .input(BodyDisableOriginTokenV1OriginTokenDisablePutSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OriginTokenEnable: t.procedure
    .input(BodyEnableOriginTokenV1OriginTokenEnablePutSchema)
    .output(v.any())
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
    .input(v.object({ source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)) }))
    .output(V1ModelsSourceSourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIpSourceRangeTimeRange: t.procedure
    .input(
      v.object({
        source: v.pipe(v.string(), v.regex(/^([A-Z0-9\_]+)$/)),
        time_range: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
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
      v.object({
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page to be returned'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description('The number of items per page'),
        ),
      }),
    )
    .output(ActivityCollectionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ua: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .output(UACollectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UaCsv: t.procedure.output(UACollectionOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UaDeviceCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(DeviceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaFamilyCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(FamilyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaOsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(OSOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaTypeCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(TypeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaVendorCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.regex(/^[A-Z0-9_]+/)) }))
    .output(VendorOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaUserAgentUrlencoded: t.procedure
    .input(v.object({ user_agent_urlencoded: v.string() }))
    .output(UAOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
