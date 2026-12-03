import * as z from 'zod'

export const AssociateDomainResponseSchema = z.object({})

export type AssociateDomainResponseSchema = z.infer<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedExceptionSchema = z.infer<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorExceptionSchema = z.infer<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsExceptionSchema = z.infer<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const IdSchema = z.string().min(1).max(256)

export type IdSchema = z.infer<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = z.object({
  AuthorizationProviderId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
    )
    .exactOptional(),
})

export type AssociateWebsiteAuthorizationProviderResponseSchema = z.infer<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = z.object({
  WebsiteCaId: z
    .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the CA.' }))
    .exactOptional(),
})

export type AssociateWebsiteCertificateAuthorityResponseSchema = z.infer<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = z.string().min(20).max(2048)

export type FleetArnSchema = z.infer<typeof FleetArnSchema>

export const CreateFleetResponseSchema = z.object({
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    )
    .exactOptional(),
})

export type CreateFleetResponseSchema = z.infer<typeof CreateFleetResponseSchema>

export const TagValueSchema = z.string().max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const DeleteFleetResponseSchema = z.object({})

export type DeleteFleetResponseSchema = z.infer<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = z
  .string()
  .regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)

export type AuditStreamArnSchema = z.infer<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = z.object({
  AuditStreamArn: z
    .intersection(
      AuditStreamArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
        }),
    )
    .exactOptional(),
})

export type DescribeAuditStreamConfigurationResponseSchema = z.infer<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = z.string().regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type VpcIdSchema = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z.string().regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SubnetIdSchema = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema)

export type SubnetIdsSchema = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z.string().regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SecurityGroupIdSchema = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z.array(SecurityGroupIdSchema).max(5)

export type SecurityGroupIdsSchema = z.infer<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = z.object({
  VpcId: z
    .intersection(
      VpcIdSchema,
      z.any().meta({ description: 'The VPC with connectivity to associated websites.' }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description: 'The security groups associated with access to the provided subnets.',
        }),
    )
    .exactOptional(),
})

export type DescribeCompanyNetworkConfigurationResponseSchema = z.infer<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = z.enum(['ACTIVE', 'SIGNED_OUT'])

export type DeviceStatusSchema = z.infer<typeof DeviceStatusSchema>

export const DeviceModelSchema = z.string().min(1).max(256)

export type DeviceModelSchema = z.infer<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = z.string().min(1).max(256)

export type DeviceManufacturerSchema = z.infer<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = z.string().min(1).max(256)

export type DeviceOperatingSystemNameSchema = z.infer<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = z.string().min(1).max(256)

export type DeviceOperatingSystemVersionSchema = z.infer<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = z.string().min(1).max(256)

export type DevicePatchLevelSchema = z.infer<typeof DevicePatchLevelSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTimeSchema = z.infer<typeof DateTimeSchema>

export const UsernameSchema = z.string().min(1).max(256)

export type UsernameSchema = z.infer<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = z.object({
  Status: z
    .intersection(
      DeviceStatusSchema,
      z.any().meta({ description: 'The current state of the device.' }),
    )
    .exactOptional(),
  Model: z
    .intersection(DeviceModelSchema, z.any().meta({ description: 'The model of the device.' }))
    .exactOptional(),
  Manufacturer: z
    .intersection(
      DeviceManufacturerSchema,
      z.any().meta({ description: 'The manufacturer of the device.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      DeviceOperatingSystemNameSchema,
      z.any().meta({ description: 'The operating system of the device.' }),
    )
    .exactOptional(),
  OperatingSystemVersion: z
    .intersection(
      DeviceOperatingSystemVersionSchema,
      z.any().meta({ description: 'The operating system version of the device.' }),
    )
    .exactOptional(),
  PatchLevel: z
    .intersection(
      DevicePatchLevelSchema,
      z.any().meta({ description: 'The operating system patch level of the device.' }),
    )
    .exactOptional(),
  FirstAccessedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date that the device first signed in to Amazon WorkLink.' }),
    )
    .exactOptional(),
  LastAccessedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The date that the device last accessed Amazon WorkLink.' }),
    )
    .exactOptional(),
  Username: z
    .intersection(
      UsernameSchema,
      z.any().meta({ description: 'The user name associated with the device.' }),
    )
    .exactOptional(),
})

export type DescribeDeviceResponseSchema = z.infer<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = z
  .string()
  .regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(8192)

export type CertificateSchema = z.infer<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = z.object({
  DeviceCaCertificate: z
    .intersection(
      CertificateSchema,
      z
        .any()
        .meta({
          description:
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        }),
    )
    .exactOptional(),
})

export type DescribeDevicePolicyConfigurationResponseSchema = z.infer<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
  .min(1)
  .max(253)

export type DomainNameSchema = z.infer<typeof DomainNameSchema>

export const DisplayNameSchema = z.string().max(100)

export type DisplayNameSchema = z.infer<typeof DisplayNameSchema>

export const DomainStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'ASSOCIATING',
  'ACTIVE',
  'INACTIVE',
  'DISASSOCIATING',
  'DISASSOCIATED',
  'FAILED_TO_ASSOCIATE',
  'FAILED_TO_DISASSOCIATE',
])

export type DomainStatusSchema = z.infer<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)

export type AcmCertificateArnSchema = z.infer<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = z.object({
  DomainName: z
    .intersection(DomainNameSchema, z.any().meta({ description: 'The name of the domain.' }))
    .exactOptional(),
  DisplayName: z
    .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
    .exactOptional(),
  CreatedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the domain was added.' }),
    )
    .exactOptional(),
  DomainStatus: z
    .intersection(
      DomainStatusSchema,
      z.any().meta({ description: 'The current state for the domain.' }),
    )
    .exactOptional(),
  AcmCertificateArn: z
    .intersection(
      AcmCertificateArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        }),
    )
    .exactOptional(),
})

export type DescribeDomainResponseSchema = z.infer<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = z
  .string()
  .regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
  .min(1)
  .max(48)

export type FleetNameSchema = z.infer<typeof FleetNameSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const CompanyCodeSchema = z.string().min(1).max(32)

export type CompanyCodeSchema = z.infer<typeof CompanyCodeSchema>

export const FleetStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'DELETED',
  'FAILED_TO_CREATE',
  'FAILED_TO_DELETE',
])

export type FleetStatusSchema = z.infer<typeof FleetStatusSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = z.object({
  CreatedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the fleet was created.' }),
    )
    .exactOptional(),
  LastUpdatedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the fleet was last updated.' }),
    )
    .exactOptional(),
  FleetName: z
    .intersection(FleetNameSchema, z.any().meta({ description: 'The name of the fleet.' }))
    .exactOptional(),
  DisplayName: z
    .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
    .exactOptional(),
  OptimizeForEndUserLocation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
    )
    .exactOptional(),
  CompanyCode: z
    .intersection(
      CompanyCodeSchema,
      z
        .any()
        .meta({
          description: 'The identifier used by users to sign in to the Amazon WorkLink app.',
        }),
    )
    .exactOptional(),
  FleetStatus: z
    .intersection(
      FleetStatusSchema,
      z.any().meta({ description: 'The current state of the fleet.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
    )
    .exactOptional(),
})

export type DescribeFleetMetadataResponseSchema = z.infer<
  typeof DescribeFleetMetadataResponseSchema
>

export const IdentityProviderTypeSchema = z.literal('SAML')

export type IdentityProviderTypeSchema = z.infer<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = z.string().min(1).max(204800)

export type SamlMetadataSchema = z.infer<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = z.object({
  IdentityProviderType: z
    .intersection(
      IdentityProviderTypeSchema,
      z.any().meta({ description: 'The type of identity provider.' }),
    )
    .exactOptional(),
  ServiceProviderSamlMetadata: z
    .intersection(
      SamlMetadataSchema,
      z
        .any()
        .meta({
          description: 'The SAML metadata document uploaded to the user’s identity provider.',
        }),
    )
    .exactOptional(),
  IdentityProviderSamlMetadata: z
    .intersection(
      SamlMetadataSchema,
      z
        .any()
        .meta({
          description: 'The SAML metadata document provided by the user’s identity provider.',
        }),
    )
    .exactOptional(),
})

export type DescribeIdentityProviderConfigurationResponseSchema = z.infer<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateSchema,
      z.any().meta({ description: 'The root certificate of the certificate authority.' }),
    )
    .exactOptional(),
  CreatedTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the certificate authority was added.' }),
    )
    .exactOptional(),
  DisplayName: z
    .intersection(
      DisplayNameSchema,
      z.any().meta({ description: 'The certificate name to display.' }),
    )
    .exactOptional(),
})

export type DescribeWebsiteCertificateAuthorityResponseSchema = z.infer<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = z.object({})

export type DisassociateDomainResponseSchema = z.infer<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = z.object({})

export type DisassociateWebsiteAuthorizationProviderResponseSchema = z.infer<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = z.object({})

export type DisassociateWebsiteCertificateAuthorityResponseSchema = z.infer<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = z
  .object({
    DeviceId: z
      .intersection(IdSchema, z.any().meta({ description: 'The ID of the device.' }))
      .exactOptional(),
    DeviceStatus: z
      .intersection(DeviceStatusSchema, z.any().meta({ description: 'The status of the device.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of devices.' })

export type DeviceSummarySchema = z.infer<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = z.array(DeviceSummarySchema)

export type DeviceSummaryListSchema = z.infer<typeof DeviceSummaryListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(4096)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListDevicesResponseSchema = z.object({
  Devices: z
    .intersection(
      DeviceSummaryListSchema,
      z.any().meta({ description: 'Information about the devices.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListDevicesResponseSchema = z.infer<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
    CreatedTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the domain was created.' }),
    ),
    DomainStatus: z.intersection(
      DomainStatusSchema,
      z.any().meta({ description: 'The status of the domain.' }),
    ),
  })
  .meta({ description: 'The summary of the domain.' })

export type DomainSummarySchema = z.infer<typeof DomainSummarySchema>

export const DomainSummaryListSchema = z.array(DomainSummarySchema)

export type DomainSummaryListSchema = z.infer<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = z.object({
  Domains: z
    .intersection(
      DomainSummaryListSchema,
      z.any().meta({ description: 'Information about the domains.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListDomainsResponseSchema = z.infer<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = z
  .object({
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the fleet was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the fleet was last updated.' }),
      )
      .exactOptional(),
    FleetName: z
      .intersection(FleetNameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The name of the fleet to display.' }),
      )
      .exactOptional(),
    CompanyCode: z
      .intersection(
        CompanyCodeSchema,
        z
          .any()
          .meta({
            description: 'The identifier used by users to sign into the Amazon WorkLink app.',
          }),
      )
      .exactOptional(),
    FleetStatus: z
      .intersection(FleetStatusSchema, z.any().meta({ description: 'The status of the fleet.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the fleet.' })

export type FleetSummarySchema = z.infer<typeof FleetSummarySchema>

export const FleetSummaryListSchema = z.array(FleetSummarySchema)

export type FleetSummaryListSchema = z.infer<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = z.object({
  FleetSummaryList: z
    .intersection(
      FleetSummaryListSchema,
      z.any().meta({ description: 'The summary list of the fleets.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListFleetsResponseSchema = z.infer<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = z.literal('SAML')

export type AuthorizationProviderTypeSchema = z.infer<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = z
  .object({
    AuthorizationProviderId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
      )
      .exactOptional(),
    AuthorizationProviderType: z.intersection(
      AuthorizationProviderTypeSchema,
      z.any().meta({ description: 'The authorization provider type.' }),
    ),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The time of creation.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of the website authorization provider.' })

export type WebsiteAuthorizationProviderSummarySchema = z.infer<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = z.array(
  WebsiteAuthorizationProviderSummarySchema,
)

export type WebsiteAuthorizationProvidersSummaryListSchema = z.infer<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = z.object({
  WebsiteAuthorizationProviders: z
    .intersection(
      WebsiteAuthorizationProvidersSummaryListSchema,
      z.any().meta({ description: 'The website authorization providers.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListWebsiteAuthorizationProvidersResponseSchema = z.infer<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = z
  .object({
    WebsiteCaId: z
      .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the CA.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the CA was added.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of the certificate authority (CA).' })

export type WebsiteCaSummarySchema = z.infer<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = z.array(WebsiteCaSummarySchema)

export type WebsiteCaSummaryListSchema = z.infer<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = z.object({
  WebsiteCertificateAuthorities: z
    .intersection(
      WebsiteCaSummaryListSchema,
      z.any().meta({ description: 'Information about the certificates.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
    )
    .exactOptional(),
})

export type ListWebsiteCertificateAuthoritiesResponseSchema = z.infer<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = z.object({})

export type RestoreDomainAccessResponseSchema = z.infer<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = z.object({})

export type RevokeDomainAccessResponseSchema = z.infer<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = z.object({})

export type SignOutUserResponseSchema = z.infer<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = z.object({})

export type UpdateAuditStreamConfigurationResponseSchema = z.infer<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = z.object({})

export type UpdateCompanyNetworkConfigurationResponseSchema = z.infer<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = z.object({})

export type UpdateDevicePolicyConfigurationResponseSchema = z.infer<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = z.object({})

export type UpdateDomainMetadataResponseSchema = z.infer<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = z.object({})

export type UpdateFleetMetadataResponseSchema = z.infer<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = z.object({})

export type UpdateIdentityProviderConfigurationResponseSchema = z.infer<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = z.object({
  FleetArn: z.intersection(
    FleetArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The fully qualified domain name (FQDN).' }),
  ),
  DisplayName: z
    .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
    .exactOptional(),
  AcmCertificateArn: z.intersection(
    AcmCertificateArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      }),
  ),
})

export type AssociateDomainRequestSchema = z.infer<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  AuthorizationProviderType: z.intersection(
    AuthorizationProviderTypeSchema,
    z.any().meta({ description: 'The authorization provider type.' }),
  ),
  DomainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        }),
    )
    .exactOptional(),
})

export type AssociateWebsiteAuthorizationProviderRequestSchema = z.infer<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  Certificate: z.intersection(
    CertificateSchema,
    z.any().meta({ description: 'The root certificate of the CA.' }),
  ),
  DisplayName: z
    .intersection(
      DisplayNameSchema,
      z.any().meta({ description: 'The certificate name to display.' }),
    )
    .exactOptional(),
})

export type AssociateWebsiteCertificateAuthorityRequestSchema = z.infer<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = z
  .string()
  .regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(32768)

export type CertificateChainSchema = z.infer<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = z.object({
  FleetName: z.intersection(
    FleetNameSchema,
    z.any().meta({ description: 'A unique name for the fleet.' }),
  ),
  DisplayName: z
    .intersection(DisplayNameSchema, z.any().meta({ description: 'The fleet name to display.' }))
    .exactOptional(),
  OptimizeForEndUserLocation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags to add to the resource. A tag is a key-value pair.' }),
    )
    .exactOptional(),
})

export type CreateFleetRequestSchema = z.infer<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
})

export type DeleteFleetRequestSchema = z.infer<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
})

export type DescribeAuditStreamConfigurationRequestSchema = z.infer<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
})

export type DescribeCompanyNetworkConfigurationRequestSchema = z.infer<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
})

export type DescribeDevicePolicyConfigurationRequestSchema = z.infer<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DeviceId: z.intersection(
    IdSchema,
    z.any().meta({ description: "A unique identifier for a registered user's device." }),
  ),
})

export type DescribeDeviceRequestSchema = z.infer<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
})

export type DescribeDomainRequestSchema = z.infer<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = z.object({
  FleetArn: z.intersection(
    FleetArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
  ),
})

export type DescribeFleetMetadataRequestSchema = z.infer<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
})

export type DescribeIdentityProviderConfigurationRequestSchema = z.infer<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  WebsiteCaId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'A unique identifier for the certificate authority.' }),
  ),
})

export type DescribeWebsiteCertificateAuthorityRequestSchema = z.infer<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
})

export type DisassociateDomainRequestSchema = z.infer<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  AuthorizationProviderId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
  ),
})

export type DisassociateWebsiteAuthorizationProviderRequestSchema = z.infer<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  WebsiteCaId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'A unique identifier for the CA.' }),
  ),
})

export type DisassociateWebsiteCertificateAuthorityRequestSchema = z.infer<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = z.int().min(1)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be included in the next page.' }),
    )
    .exactOptional(),
})

export type ListDevicesRequestSchema = z.infer<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be included in the next page.' }),
    )
    .exactOptional(),
})

export type ListDomainsRequestSchema = z.infer<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be included in the next page.' }),
    )
    .exactOptional(),
})

export type ListFleetsRequestSchema = z.infer<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be included in the next page.' }),
    )
    .exactOptional(),
})

export type ListWebsiteAuthorizationProvidersRequestSchema = z.infer<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results to be included in the next page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
    )
    .exactOptional(),
})

export type ListWebsiteCertificateAuthoritiesRequestSchema = z.infer<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
})

export type RestoreDomainAccessRequestSchema = z.infer<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
})

export type RevokeDomainAccessRequestSchema = z.infer<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  Username: z.intersection(UsernameSchema, z.any().meta({ description: 'The name of the user.' })),
})

export type SignOutUserRequestSchema = z.infer<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The tags to add to the resource. A tag is a key-value pair.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  AuditStreamArn: z
    .intersection(
      AuditStreamArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
        }),
    )
    .exactOptional(),
})

export type UpdateAuditStreamConfigurationRequestSchema = z.infer<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  VpcId: z.intersection(
    VpcIdSchema,
    z.any().meta({ description: 'The VPC with connectivity to associated websites.' }),
  ),
  SubnetIds: z.intersection(
    SubnetIdsSchema,
    z
      .any()
      .meta({
        description:
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      }),
  ),
  SecurityGroupIds: z.intersection(
    SecurityGroupIdsSchema,
    z
      .any()
      .meta({ description: 'The security groups associated with access to the provided subnets.' }),
  ),
})

export type UpdateCompanyNetworkConfigurationRequestSchema = z.infer<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DeviceCaCertificate: z
    .intersection(
      CertificateChainSchema,
      z
        .any()
        .meta({
          description:
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        }),
    )
    .exactOptional(),
})

export type UpdateDevicePolicyConfigurationRequestSchema = z.infer<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
  DisplayName: z
    .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
    .exactOptional(),
})

export type UpdateDomainMetadataRequestSchema = z.infer<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  DisplayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        }),
    )
    .exactOptional(),
  OptimizeForEndUserLocation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetMetadataRequestSchema = z.infer<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = z.object({
  FleetArn: z.intersection(FleetArnSchema, z.any().meta({ description: 'The ARN of the fleet.' })),
  IdentityProviderType: z.intersection(
    IdentityProviderTypeSchema,
    z.any().meta({ description: 'The type of identity provider.' }),
  ),
  IdentityProviderSamlMetadata: z
    .intersection(
      SamlMetadataSchema,
      z
        .any()
        .meta({
          description:
            'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        }),
    )
    .exactOptional(),
})

export type UpdateIdentityProviderConfigurationRequestSchema = z.infer<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>
