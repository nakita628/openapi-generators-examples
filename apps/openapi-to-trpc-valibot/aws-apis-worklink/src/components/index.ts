import * as v from 'valibot'

export const AssociateDomainResponseSchema = v.partial(v.object({}))

export type AssociateDomainResponseSchema = v.InferOutput<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorExceptionSchema = v.InferOutput<
  typeof InternalServerErrorExceptionSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const IdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type IdSchema = v.InferOutput<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = v.partial(
  v.object({
    AuthorizationProviderId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
    ]),
  }),
)

export type AssociateWebsiteAuthorizationProviderResponseSchema = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = v.partial(
  v.object({
    WebsiteCaId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the CA.')),
    ]),
  }),
)

export type AssociateWebsiteCertificateAuthorityResponseSchema = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type FleetArnSchema = v.InferOutput<typeof FleetArnSchema>

export const CreateFleetResponseSchema = v.partial(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
  }),
)

export type CreateFleetResponseSchema = v.InferOutput<typeof CreateFleetResponseSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const DeleteFleetResponseSchema = v.partial(v.object({}))

export type DeleteFleetResponseSchema = v.InferOutput<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/),
)

export type AuditStreamArnSchema = v.InferOutput<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = v.partial(
  v.object({
    AuditStreamArn: v.intersect([
      AuditStreamArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
        ),
      ),
    ]),
  }),
)

export type DescribeAuditStreamConfigurationResponseSchema = v.InferOutput<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type VpcIdSchema = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type SubnetIdSchema = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.array(SubnetIdSchema)

export type SubnetIdsSchema = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(v.string(), v.regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type SecurityGroupIdSchema = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5))

export type SecurityGroupIdsSchema = v.InferOutput<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = v.partial(
  v.object({
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(v.any(), v.description('The VPC with connectivity to associated websites.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      ),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description('The security groups associated with access to the provided subnets.'),
      ),
    ]),
  }),
)

export type DescribeCompanyNetworkConfigurationResponseSchema = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = v.picklist(['ACTIVE', 'SIGNED_OUT'])

export type DeviceStatusSchema = v.InferOutput<typeof DeviceStatusSchema>

export const DeviceModelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceModelSchema = v.InferOutput<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceManufacturerSchema = v.InferOutput<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceOperatingSystemNameSchema = v.InferOutput<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceOperatingSystemVersionSchema = v.InferOutput<
  typeof DeviceOperatingSystemVersionSchema
>

export const DevicePatchLevelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DevicePatchLevelSchema = v.InferOutput<typeof DevicePatchLevelSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeSchema = v.InferOutput<typeof DateTimeSchema>

export const UsernameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type UsernameSchema = v.InferOutput<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      DeviceStatusSchema,
      v.pipe(v.any(), v.description('The current state of the device.')),
    ]),
    Model: v.intersect([
      DeviceModelSchema,
      v.pipe(v.any(), v.description('The model of the device.')),
    ]),
    Manufacturer: v.intersect([
      DeviceManufacturerSchema,
      v.pipe(v.any(), v.description('The manufacturer of the device.')),
    ]),
    OperatingSystem: v.intersect([
      DeviceOperatingSystemNameSchema,
      v.pipe(v.any(), v.description('The operating system of the device.')),
    ]),
    OperatingSystemVersion: v.intersect([
      DeviceOperatingSystemVersionSchema,
      v.pipe(v.any(), v.description('The operating system version of the device.')),
    ]),
    PatchLevel: v.intersect([
      DevicePatchLevelSchema,
      v.pipe(v.any(), v.description('The operating system patch level of the device.')),
    ]),
    FirstAccessedTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The date that the device first signed in to Amazon WorkLink.'),
      ),
    ]),
    LastAccessedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date that the device last accessed Amazon WorkLink.')),
    ]),
    Username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description('The user name associated with the device.')),
    ]),
  }),
)

export type DescribeDeviceResponseSchema = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = v.pipe(
  v.string(),
  v.regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = v.partial(
  v.object({
    DeviceCaCertificate: v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
      ),
    ]),
  }),
)

export type DescribeDevicePolicyConfigurationResponseSchema = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type DomainNameSchema = v.InferOutput<typeof DomainNameSchema>

export const DisplayNameSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type DisplayNameSchema = v.InferOutput<typeof DisplayNameSchema>

export const DomainStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'ASSOCIATING',
  'ACTIVE',
  'INACTIVE',
  'DISASSOCIATING',
  'DISASSOCIATED',
  'FAILED_TO_ASSOCIATE',
  'FAILED_TO_DISASSOCIATE',
])

export type DomainStatusSchema = v.InferOutput<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/),
)

export type AcmCertificateArnSchema = v.InferOutput<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = v.partial(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The name to display.')),
    ]),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the domain was added.')),
    ]),
    DomainStatus: v.intersect([
      DomainStatusSchema,
      v.pipe(v.any(), v.description('The current state for the domain.')),
    ]),
    AcmCertificateArn: v.intersect([
      AcmCertificateArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        ),
      ),
    ]),
  }),
)

export type DescribeDomainResponseSchema = v.InferOutput<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
  v.minCodePoints(1),
  v.maxCodePoints(48),
)

export type FleetNameSchema = v.InferOutput<typeof FleetNameSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const CompanyCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type CompanyCodeSchema = v.InferOutput<typeof CompanyCodeSchema>

export const FleetStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'DELETED',
  'FAILED_TO_CREATE',
  'FAILED_TO_DELETE',
])

export type FleetStatusSchema = v.InferOutput<typeof FleetStatusSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = v.partial(
  v.object({
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the fleet was created.')),
    ]),
    LastUpdatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the fleet was last updated.')),
    ]),
    FleetName: v.intersect([
      FleetNameSchema,
      v.pipe(v.any(), v.description('The name of the fleet.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The name to display.')),
    ]),
    OptimizeForEndUserLocation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
    CompanyCode: v.intersect([
      CompanyCodeSchema,
      v.pipe(
        v.any(),
        v.description('The identifier used by users to sign in to the Amazon WorkLink app.'),
      ),
    ]),
    FleetStatus: v.intersect([
      FleetStatusSchema,
      v.pipe(v.any(), v.description('The current state of the fleet.')),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags attached to the resource. A tag is a key-value pair.'),
      ),
    ]),
  }),
)

export type DescribeFleetMetadataResponseSchema = v.InferOutput<
  typeof DescribeFleetMetadataResponseSchema
>

export const IdentityProviderTypeSchema = v.literal('SAML')

export type IdentityProviderTypeSchema = v.InferOutput<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800))

export type SamlMetadataSchema = v.InferOutput<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = v.partial(
  v.object({
    IdentityProviderType: v.intersect([
      IdentityProviderTypeSchema,
      v.pipe(v.any(), v.description('The type of identity provider.')),
    ]),
    ServiceProviderSamlMetadata: v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description('The SAML metadata document uploaded to the user’s identity provider.'),
      ),
    ]),
    IdentityProviderSamlMetadata: v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description('The SAML metadata document provided by the user’s identity provider.'),
      ),
    ]),
  }),
)

export type DescribeIdentityProviderConfigurationResponseSchema = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(v.any(), v.description('The root certificate of the certificate authority.')),
    ]),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the certificate authority was added.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The certificate name to display.')),
    ]),
  }),
)

export type DescribeWebsiteCertificateAuthorityResponseSchema = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = v.partial(v.object({}))

export type DisassociateDomainResponseSchema = v.InferOutput<
  typeof DisassociateDomainResponseSchema
>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = v.partial(v.object({}))

export type DisassociateWebsiteAuthorizationProviderResponseSchema = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = v.partial(v.object({}))

export type DisassociateWebsiteCertificateAuthorityResponseSchema = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = v.pipe(
  v.partial(
    v.object({
      DeviceId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
      DeviceStatus: v.intersect([
        DeviceStatusSchema,
        v.pipe(v.any(), v.description('The status of the device.')),
      ]),
    }),
  ),
  v.description('The summary of devices.'),
)

export type DeviceSummarySchema = v.InferOutput<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = v.array(DeviceSummarySchema)

export type DeviceSummaryListSchema = v.InferOutput<typeof DeviceSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([
      DeviceSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the devices.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListDevicesResponseSchema = v.InferOutput<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    DisplayName: v.optional(
      v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
    ),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the domain was created.')),
    ]),
    DomainStatus: v.intersect([
      DomainStatusSchema,
      v.pipe(v.any(), v.description('The status of the domain.')),
    ]),
  }),
  v.description('The summary of the domain.'),
)

export type DomainSummarySchema = v.InferOutput<typeof DomainSummarySchema>

export const DomainSummaryListSchema = v.array(DomainSummarySchema)

export type DomainSummaryListSchema = v.InferOutput<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = v.partial(
  v.object({
    Domains: v.intersect([
      DomainSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the domains.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListDomainsResponseSchema = v.InferOutput<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = v.pipe(
  v.partial(
    v.object({
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the fleet was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the fleet was last updated.')),
      ]),
      FleetName: v.intersect([
        FleetNameSchema,
        v.pipe(v.any(), v.description('The name of the fleet.')),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name of the fleet to display.')),
      ]),
      CompanyCode: v.intersect([
        CompanyCodeSchema,
        v.pipe(
          v.any(),
          v.description('The identifier used by users to sign into the Amazon WorkLink app.'),
        ),
      ]),
      FleetStatus: v.intersect([
        FleetStatusSchema,
        v.pipe(v.any(), v.description('The status of the fleet.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags attached to the resource. A tag is a key-value pair.'),
        ),
      ]),
    }),
  ),
  v.description('The summary of the fleet.'),
)

export type FleetSummarySchema = v.InferOutput<typeof FleetSummarySchema>

export const FleetSummaryListSchema = v.array(FleetSummarySchema)

export type FleetSummaryListSchema = v.InferOutput<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = v.partial(
  v.object({
    FleetSummaryList: v.intersect([
      FleetSummaryListSchema,
      v.pipe(v.any(), v.description('The summary list of the fleets.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListFleetsResponseSchema = v.InferOutput<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags attached to the resource. A tag is a key-value pair.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const AuthorizationProviderTypeSchema = v.literal('SAML')

export type AuthorizationProviderTypeSchema = v.InferOutput<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = v.pipe(
  v.object({
    AuthorizationProviderId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
      ]),
    ),
    AuthorizationProviderType: v.intersect([
      AuthorizationProviderTypeSchema,
      v.pipe(v.any(), v.description('The authorization provider type.')),
    ]),
    DomainName: v.optional(
      v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          ),
        ),
      ]),
    ),
    CreatedTime: v.optional(
      v.intersect([DateTimeSchema, v.pipe(v.any(), v.description('The time of creation.'))]),
    ),
  }),
  v.description('The summary of the website authorization provider.'),
)

export type WebsiteAuthorizationProviderSummarySchema = v.InferOutput<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = v.array(
  WebsiteAuthorizationProviderSummarySchema,
)

export type WebsiteAuthorizationProvidersSummaryListSchema = v.InferOutput<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = v.partial(
  v.object({
    WebsiteAuthorizationProviders: v.intersect([
      WebsiteAuthorizationProvidersSummaryListSchema,
      v.pipe(v.any(), v.description('The website authorization providers.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  }),
)

export type ListWebsiteAuthorizationProvidersResponseSchema = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = v.pipe(
  v.partial(
    v.object({
      WebsiteCaId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the CA.')),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the CA was added.')),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name to display.')),
      ]),
    }),
  ),
  v.description('The summary of the certificate authority (CA).'),
)

export type WebsiteCaSummarySchema = v.InferOutput<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = v.array(WebsiteCaSummarySchema)

export type WebsiteCaSummaryListSchema = v.InferOutput<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = v.partial(
  v.object({
    WebsiteCertificateAuthorities: v.intersect([
      WebsiteCaSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the certificates.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListWebsiteCertificateAuthoritiesResponseSchema = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = v.partial(v.object({}))

export type RestoreDomainAccessResponseSchema = v.InferOutput<
  typeof RestoreDomainAccessResponseSchema
>

export const RevokeDomainAccessResponseSchema = v.partial(v.object({}))

export type RevokeDomainAccessResponseSchema = v.InferOutput<
  typeof RevokeDomainAccessResponseSchema
>

export const SignOutUserResponseSchema = v.partial(v.object({}))

export type SignOutUserResponseSchema = v.InferOutput<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateAuditStreamConfigurationResponseSchema = v.InferOutput<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateCompanyNetworkConfigurationResponseSchema = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateDevicePolicyConfigurationResponseSchema = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = v.partial(v.object({}))

export type UpdateDomainMetadataResponseSchema = v.InferOutput<
  typeof UpdateDomainMetadataResponseSchema
>

export const UpdateFleetMetadataResponseSchema = v.partial(v.object({}))

export type UpdateFleetMetadataResponseSchema = v.InferOutput<
  typeof UpdateFleetMetadataResponseSchema
>

export const UpdateIdentityProviderConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateIdentityProviderConfigurationResponseSchema = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = v.object({
  FleetArn: v.intersect([
    FleetArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The fully qualified domain name (FQDN).')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
  ),
  AcmCertificateArn: v.intersect([
    AcmCertificateArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      ),
    ),
  ]),
})

export type AssociateDomainRequestSchema = v.InferOutput<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuthorizationProviderType: v.intersect([
    AuthorizationProviderTypeSchema,
    v.pipe(v.any(), v.description('The authorization provider type.')),
  ]),
  DomainName: v.optional(
    v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        ),
      ),
    ]),
  ),
})

export type AssociateWebsiteAuthorizationProviderRequestSchema = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  Certificate: v.intersect([
    CertificateSchema,
    v.pipe(v.any(), v.description('The root certificate of the CA.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The certificate name to display.')),
    ]),
  ),
})

export type AssociateWebsiteCertificateAuthorityRequestSchema = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = v.pipe(
  v.string(),
  v.regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type CertificateChainSchema = v.InferOutput<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = v.object({
  FleetName: v.intersect([
    FleetNameSchema,
    v.pipe(v.any(), v.description('A unique name for the fleet.')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The fleet name to display.'))]),
  ),
  OptimizeForEndUserLocation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(' The tags to add to the resource. A tag is a key-value pair.'),
      ),
    ]),
  ),
})

export type CreateFleetRequestSchema = v.InferOutput<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DeleteFleetRequestSchema = v.InferOutput<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeAuditStreamConfigurationRequestSchema = v.InferOutput<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeCompanyNetworkConfigurationRequestSchema = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeDevicePolicyConfigurationRequestSchema = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DeviceId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description("A unique identifier for a registered user's device.")),
  ]),
})

export type DescribeDeviceRequestSchema = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type DescribeDomainRequestSchema = v.InferOutput<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = v.object({
  FleetArn: v.intersect([
    FleetArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
  ]),
})

export type DescribeFleetMetadataRequestSchema = v.InferOutput<
  typeof DescribeFleetMetadataRequestSchema
>

export const DescribeIdentityProviderConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeIdentityProviderConfigurationRequestSchema = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  WebsiteCaId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the certificate authority.')),
  ]),
})

export type DescribeWebsiteCertificateAuthorityRequestSchema = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type DisassociateDomainRequestSchema = v.InferOutput<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuthorizationProviderId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
  ]),
})

export type DisassociateWebsiteAuthorizationProviderRequestSchema = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  WebsiteCaId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the CA.')),
  ]),
})

export type DisassociateWebsiteCertificateAuthorityRequestSchema = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListDevicesRequestSchema = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListDomainsRequestSchema = v.InferOutput<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  }),
)

export type ListFleetsRequestSchema = v.InferOutput<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListWebsiteAuthorizationProvidersRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListWebsiteAuthorizationProvidersRequestSchema = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
})

export type ListWebsiteCertificateAuthoritiesRequestSchema = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type RestoreDomainAccessRequestSchema = v.InferOutput<
  typeof RestoreDomainAccessRequestSchema
>

export const RevokeDomainAccessRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type RevokeDomainAccessRequestSchema = v.InferOutput<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  Username: v.intersect([UsernameSchema, v.pipe(v.any(), v.description('The name of the user.'))]),
})

export type SignOutUserRequestSchema = v.InferOutput<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags to add to the resource. A tag is a key-value pair.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuditStreamArn: v.optional(
    v.intersect([
      AuditStreamArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the Amazon Kinesis data stream that receives the audit events.'),
      ),
    ]),
  ),
})

export type UpdateAuditStreamConfigurationRequestSchema = v.InferOutput<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  VpcId: v.intersect([
    VpcIdSchema,
    v.pipe(v.any(), v.description('The VPC with connectivity to associated websites.')),
  ]),
  SubnetIds: v.intersect([
    SubnetIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      ),
    ),
  ]),
  SecurityGroupIds: v.intersect([
    SecurityGroupIdsSchema,
    v.pipe(
      v.any(),
      v.description('The security groups associated with access to the provided subnets.'),
    ),
  ]),
})

export type UpdateCompanyNetworkConfigurationRequestSchema = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DeviceCaCertificate: v.optional(
    v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
      ),
    ]),
  ),
})

export type UpdateDevicePolicyConfigurationRequestSchema = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
  ),
})

export type UpdateDomainMetadataRequestSchema = v.InferOutput<
  typeof UpdateDomainMetadataRequestSchema
>

export const UpdateFleetMetadataRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DisplayName: v.optional(
    v.intersect([
      DisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
        ),
      ),
    ]),
  ),
  OptimizeForEndUserLocation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
  ),
})

export type UpdateFleetMetadataRequestSchema = v.InferOutput<
  typeof UpdateFleetMetadataRequestSchema
>

export const UpdateIdentityProviderConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  IdentityProviderType: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The type of identity provider.')),
  ]),
  IdentityProviderSamlMetadata: v.optional(
    v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        ),
      ),
    ]),
  ),
})

export type UpdateIdentityProviderConfigurationRequestSchema = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>
