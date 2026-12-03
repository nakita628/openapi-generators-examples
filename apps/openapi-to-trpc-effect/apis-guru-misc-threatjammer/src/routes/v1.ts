import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAll: t.procedure
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateIpAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowlist_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable full description of the list',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the list' })),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)),
            ).annotate({ description: 'The list of tags to associate with the list' }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowlist_id: Schema.String.check(Schema.isUUID()),
          append: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The name of the resources to append to the allowlist',
            }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The name of the resources to remove from the allowlist',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPrivateAllowlistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPrivateAllowlistIdOrigin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowlist_id: Schema.String.check(Schema.isUUID()),
          origin: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2083, {
              expected: 'a string of at most 2083 characters',
            }),
          ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
          status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
            description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAll: t.procedure
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicIpAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwned: t.procedure
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicOwnedResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AllowlistPublicAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowlist_id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
            description: 'The status of the list. ACTIVE or INACTIVE',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AllowlistPublicAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AllowlistPublicAllowlistIdOrigin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowlist_id: Schema.String.check(Schema.isUUID()),
          origin: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2083, {
              expected: 'a string of at most 2083 characters',
            }),
          ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
          status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
            description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnIpIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsnPrefix: t.procedure
    .input(Schema.toStandardSchemaV1(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema))
    .output(Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemRegistryOutputSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnRegistryCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutonomousSystemRegistryOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemStatusOutputSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnStatusCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['assigned', 'reserved', 'available', 'allocated']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutonomousSystemStatusOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AutonomousSystemOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsnNumberPrefixes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AutonomousSystemPrefixesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssessIpCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssessIpIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(IPAssessmentOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterIpIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatacenterPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    )
    .output(Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ datacenter_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatacenterOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatacenterDatacenterIdPrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datacenter_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatacenterPrefixesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetIp: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetTypeCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetIpName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetTypeOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DenylistPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema))
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAll: t.procedure
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateAllResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateIpAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denylist_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable full description of the list',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the list' })),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)),
            ).annotate({ description: 'The list of tags to associate with the list' }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Optional. The Time To Live (TTL) of a resource in the list in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denylist_id: Schema.String.check(Schema.isUUID()),
          append: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The name of the resources to append to the denylist',
            }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The name of the resources to remove from the denylist',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPrivateDenylistIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPrivateDenylistIdOrigin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denylist_id: Schema.String.check(Schema.isUUID()),
          origin: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2083, {
              expected: 'a string of at most 2083 characters',
            }),
          ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
          status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
            description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicAll: t.procedure
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicAllResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicIpAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwned: t.procedure
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicOwnedResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistPublicDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denylist_id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
            description: 'The status of the list. ACTIVE or INACTIVE',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistPublicDenylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DenylistPublicDenylistIdOrigin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denylist_id: Schema.String.check(Schema.isUUID()),
          origin: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2083, {
              expected: 'a string of at most 2083 characters',
            }),
          ).annotate({ description: 'The protocol and domain of the origin to change the status' }),
          status: Schema.Literals(['ACTIVE', 'INACTIVE', 'DELETED']).annotate({
            description: 'The status of the list. ACTIVE, INACTIVE, DELETED',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistReportedIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description:
                'The dataset list type to filter for. Must be uppercase, numbers and underscore',
            }),
          ),
          reported_before: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
            }),
          ),
          reported_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
            }),
          ),
          expires_before: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            }),
          ),
          expires_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
            }),
          ),
          greater_than: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
            }),
          ),
          less_than: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
            }),
          ),
          ip_protocol_version: Schema.Literals(['ALL', 'IPV4', 'IPV6'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('ALL')))
            .annotate({
              description:
                'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
            }),
          output_format: Schema.Literals(['JSON', 'CSV', 'AWS-WAF'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('JSON')))
            .annotate({ description: 'The output format of the datasets.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPListCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DenylistReportedIpIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(IPListOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DenylistReportedIpIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Geo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GeoCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GeoIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GeoIPOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIdLogchangeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ logchange_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPLogOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LogIpIpAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip_address: Schema.String.annotate({
            description: 'The IPv4 or IPv6 address to asses the risk',
          }),
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description: 'The name of the dataset to restrict the query',
            }),
          ),
          logged_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPLogCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Origin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Origin: t.procedure
    .input(Schema.toStandardSchemaV1(BodyUpdateConfigurationOriginV1OriginPutSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginAddressStatusCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginAll: t.procedure
    .output(Schema.toStandardSchemaV1(OriginCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginClientAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
          to_timestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginClientAnalysisCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginCookies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginCookieIdStatusCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginScriptsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          address: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
                ),
              ),
            ]).annotate({ description: 'The IP address to query the status' }),
          ),
          cookie_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The cookie id to query the status',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetailStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_id: Schema.Literals(['pass', 'block', 'challenge', 'bypass', 'ignore']).annotate({
            description: 'The status id to query the details',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginStatusDetailsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginStatusDetails: t.procedure
    .output(Schema.toStandardSchemaV1(OriginStatusDetailsCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTrafficAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
          }),
          to_timestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OriginTrafficAnalysisCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginToken: t.procedure
    .input(Schema.toStandardSchemaV1(BodyQueryOriginTokenInfoV1OriginTokenPostSchema))
    .output(Schema.toStandardSchemaV1(OriginTokenOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OriginToken: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDeleteTokenV1OriginTokenDeleteSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OriginTokenAll: t.procedure
    .output(Schema.toStandardSchemaV1(OriginTokenCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OriginTokenDisable: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDisableOriginTokenV1OriginTokenDisablePutSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OriginTokenEnable: t.procedure
    .input(Schema.toStandardSchemaV1(BodyEnableOriginTokenV1OriginTokenEnablePutSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OriginTokenNew: t.procedure
    .input(Schema.toStandardSchemaV1(OriginTokenInputSchema))
    .output(Schema.toStandardSchemaV1(OriginTokenOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIp: t.procedure
    .output(Schema.toStandardSchemaV1(SourceCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIpSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1ModelsSourceSourceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceIpSourceRangeTimeRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)),
          time_range: Schema.Literals([
            '1H',
            '6H',
            '12H',
            '1D',
            '7D',
            '30D',
            '90D',
            '180D',
            '365D',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceTimeRangeOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Token: t.procedure.output(Schema.toStandardSchemaV1(TokenOutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TokenActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityCollectionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ua: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(100),
          Schema.isUnique(),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(UACollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UaCsv: t.procedure
    .output(Schema.toStandardSchemaV1(UACollectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaDeviceCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaFamilyCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FamilyOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaOsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OSOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaTypeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypeOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaVendorCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VendorOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UaUserAgentUrlencoded: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_agent_urlencoded: Schema.String })))
    .output(Schema.toStandardSchemaV1(UAOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
