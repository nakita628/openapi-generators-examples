import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AssociateDomainResponseSchema,
  AssociateWebsiteAuthorizationProviderResponseSchema,
  AssociateWebsiteCertificateAuthorityResponseSchema,
  CreateFleetResponseSchema,
  DeleteFleetResponseSchema,
  DescribeAuditStreamConfigurationResponseSchema,
  DescribeCompanyNetworkConfigurationResponseSchema,
  DescribeDevicePolicyConfigurationResponseSchema,
  DescribeDeviceResponseSchema,
  DescribeDomainResponseSchema,
  DescribeFleetMetadataResponseSchema,
  DescribeIdentityProviderConfigurationResponseSchema,
  DescribeWebsiteCertificateAuthorityResponseSchema,
  DisassociateDomainResponseSchema,
  DisassociateWebsiteAuthorizationProviderResponseSchema,
  DisassociateWebsiteCertificateAuthorityResponseSchema,
  ListDevicesResponseSchema,
  ListDomainsResponseSchema,
  ListFleetsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListWebsiteAuthorizationProvidersResponseSchema,
  ListWebsiteCertificateAuthoritiesResponseSchema,
  RestoreDomainAccessResponseSchema,
  RevokeDomainAccessResponseSchema,
  SecurityGroupIdSchema,
  SignOutUserResponseSchema,
  SubnetIdSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateAuditStreamConfigurationResponseSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
  UpdateDevicePolicyConfigurationResponseSchema,
  UpdateDomainMetadataResponseSchema,
  UpdateFleetMetadataResponseSchema,
  UpdateIdentityProviderConfigurationResponseSchema,
} from './components'

export const contract = {
  postAssociateDomain: oc
    .route({
      method: 'POST',
      path: '/associateDomain',
      description: 'Specifies a domain to be associated to Amazon WorkLink.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The Amazon Resource Name (ARN) of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The fully qualified domain name (FQDN).'),
        ),
        DisplayName: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The name to display.')),
        ),
        AcmCertificateArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
            ),
          ),
          v.description(
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
          ),
        ),
      }),
    )
    .output(AssociateDomainResponseSchema),
  postAssociateWebsiteAuthorizationProvider: oc
    .route({
      method: 'POST',
      path: '/associateWebsiteAuthorizationProvider',
      description:
        'Associates a website authorization provider with a specified fleet. This is used to authorize users against associated websites in the company network.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        AuthorizationProviderType: v.pipe(
          v.literal('SAML'),
          v.description('The authorization provider type.'),
        ),
        DomainName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(253),
            ),
            v.description(
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
            ),
          ),
        ),
      }),
    )
    .output(AssociateWebsiteAuthorizationProviderResponseSchema),
  postAssociateWebsiteCertificateAuthority: oc
    .route({
      method: 'POST',
      path: '/associateWebsiteCertificateAuthority',
      description:
        'Imports the root certificate of a certificate authority (CA) used to obtain TLS certificates used by associated websites within the company network.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        Certificate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(8192),
          ),
          v.description('The root certificate of the CA.'),
        ),
        DisplayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The certificate name to display.'),
          ),
        ),
      }),
    )
    .output(AssociateWebsiteCertificateAuthorityResponseSchema),
  postCreateFleet: oc
    .route({
      method: 'POST',
      path: '/createFleet',
      description:
        'Creates a fleet. A fleet consists of resources and the configuration that delivers associated websites to authorized users who download and set up the Amazon WorkLink app.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
            v.minCodePoints(1),
            v.maxCodePoints(48),
          ),
          v.description('A unique name for the fleet.'),
        ),
        DisplayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The fleet name to display.'),
          ),
        ),
        OptimizeForEndUserLocation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags to add to the resource. A tag is a key-value pair.'),
          ),
        ),
      }),
    )
    .output(CreateFleetResponseSchema),
  postDeleteFleet: oc
    .route({
      method: 'POST',
      path: '/deleteFleet',
      description:
        'Deletes a fleet. Prevents users from accessing previously associated websites. ',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DeleteFleetResponseSchema),
  postDescribeAuditStreamConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeAuditStreamConfiguration',
      description:
        'Describes the configuration for delivering audit streams to the customer account.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DescribeAuditStreamConfigurationResponseSchema),
  postDescribeCompanyNetworkConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeCompanyNetworkConfiguration',
      description:
        'Describes the networking configuration to access the internal websites associated with the specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DescribeCompanyNetworkConfigurationResponseSchema),
  postDescribeDevice: oc
    .route({
      method: 'POST',
      path: '/describeDevice',
      description: "Provides information about a user's device.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("A unique identifier for a registered user's device."),
        ),
      }),
    )
    .output(DescribeDeviceResponseSchema),
  postDescribeDevicePolicyConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeDevicePolicyConfiguration',
      description: 'Describes the device policy configuration for the specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DescribeDevicePolicyConfigurationResponseSchema),
  postDescribeDomain: oc
    .route({
      method: 'POST',
      path: '/describeDomain',
      description: 'Provides information about the domain.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
      }),
    )
    .output(DescribeDomainResponseSchema),
  postDescribeFleetMetadata: oc
    .route({
      method: 'POST',
      path: '/describeFleetMetadata',
      description:
        'Provides basic information for the specified fleet, excluding identity provider, networking, and device configuration details.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The Amazon Resource Name (ARN) of the fleet.'),
        ),
      }),
    )
    .output(DescribeFleetMetadataResponseSchema),
  postDescribeIdentityProviderConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeIdentityProviderConfiguration',
      description: 'Describes the identity provider configuration of the specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DescribeIdentityProviderConfigurationResponseSchema),
  postDescribeWebsiteCertificateAuthority: oc
    .route({
      method: 'POST',
      path: '/describeWebsiteCertificateAuthority',
      description: 'Provides information about the certificate authority.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        WebsiteCaId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the certificate authority.'),
        ),
      }),
    )
    .output(DescribeWebsiteCertificateAuthorityResponseSchema),
  postDisassociateDomain: oc
    .route({
      method: 'POST',
      path: '/disassociateDomain',
      description:
        'Disassociates a domain from Amazon WorkLink. End users lose the ability to access the domain with Amazon WorkLink. ',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
      }),
    )
    .output(DisassociateDomainResponseSchema),
  postDisassociateWebsiteAuthorizationProvider: oc
    .route({
      method: 'POST',
      path: '/disassociateWebsiteAuthorizationProvider',
      description:
        "Disassociates a website authorization provider from a specified fleet. After the disassociation, users can't load any associated websites that require this authorization provider.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        AuthorizationProviderId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the authorization provider.'),
        ),
      }),
    )
    .output(DisassociateWebsiteAuthorizationProviderResponseSchema),
  postDisassociateWebsiteCertificateAuthority: oc
    .route({
      method: 'POST',
      path: '/disassociateWebsiteCertificateAuthority',
      description: 'Removes a certificate authority (CA).',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        WebsiteCaId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the CA.'),
        ),
      }),
    )
    .output(DisassociateWebsiteCertificateAuthorityResponseSchema),
  postListDevices: oc
    .route({
      method: 'POST',
      path: '/listDevices',
      description: 'Retrieves a list of devices registered with the specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(ListDevicesResponseSchema),
  postListDomains: oc
    .route({
      method: 'POST',
      path: '/listDomains',
      description: 'Retrieves a list of domains associated to a specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(ListDomainsResponseSchema),
  postListFleets: oc
    .route({
      method: 'POST',
      path: '/listFleets',
      description: 'Retrieves a list of fleets for the current account and Region.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListFleetsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Retrieves a list of tags for the specified resource.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        'Adds or overwrites one or more tags for the specified resource, such as a fleet. Each tag consists of a key and an optional value. If a resource already has a tag with the same key, this operation updates its value.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to add to the resource. A tag is a key-value pair.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postListWebsiteAuthorizationProviders: oc
    .route({
      method: 'POST',
      path: '/listWebsiteAuthorizationProviders',
      description:
        'Retrieves a list of website authorization providers associated with a specified fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(ListWebsiteAuthorizationProvidersResponseSchema),
  postListWebsiteCertificateAuthorities: oc
    .route({
      method: 'POST',
      path: '/listWebsiteCertificateAuthorities',
      description:
        'Retrieves a list of certificate authorities added for the current account and Region.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(ListWebsiteCertificateAuthoritiesResponseSchema),
  postRestoreDomainAccess: oc
    .route({
      method: 'POST',
      path: '/restoreDomainAccess',
      description: 'Moves a domain to ACTIVE status if it was in the INACTIVE status.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
      }),
    )
    .output(RestoreDomainAccessResponseSchema),
  postRevokeDomainAccess: oc
    .route({
      method: 'POST',
      path: '/revokeDomainAccess',
      description: 'Moves a domain to INACTIVE status if it was in the ACTIVE status.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
      }),
    )
    .output(RevokeDomainAccessResponseSchema),
  postSignOutUser: oc
    .route({
      method: 'POST',
      path: '/signOutUser',
      description:
        'Signs the user out from all of their devices. The user can sign in again if they have valid credentials.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        Username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the user.'),
        ),
      }),
    )
    .output(SignOutUserResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes one or more tags from the specified resource.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateAuditStreamConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateAuditStreamConfiguration',
      description: 'Updates the audit stream configuration for the fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        AuditStreamArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)),
            v.description(
              'The ARN of the Amazon Kinesis data stream that receives the audit events.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateAuditStreamConfigurationResponseSchema),
  postUpdateCompanyNetworkConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateCompanyNetworkConfiguration',
      description: 'Updates the company network configuration for the fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        VpcId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)),
          v.description('The VPC with connectivity to associated websites.'),
        ),
        SubnetIds: v.pipe(
          v.array(SubnetIdSchema),
          v.description(
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
          ),
        ),
        SecurityGroupIds: v.pipe(
          v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
          v.description('The security groups associated with access to the provided subnets.'),
        ),
      }),
    )
    .output(UpdateCompanyNetworkConfigurationResponseSchema),
  postUpdateDevicePolicyConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateDevicePolicyConfiguration',
      description: 'Updates the device policy configuration for the fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DeviceCaCertificate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(32768),
            ),
            v.description(
              'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDevicePolicyConfigurationResponseSchema),
  postUpdateDomainMetadata: oc
    .route({
      method: 'POST',
      path: '/updateDomainMetadata',
      description: 'Updates domain metadata, such as DisplayName.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
        DisplayName: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The name to display.')),
        ),
      }),
    )
    .output(UpdateDomainMetadataResponseSchema),
  postUpdateFleetMetadata: oc
    .route({
      method: 'POST',
      path: '/UpdateFleetMetadata',
      description: 'Updates fleet metadata, such as DisplayName.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DisplayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The fleet name to display. The existing DisplayName is unset if null is passed.',
            ),
          ),
        ),
        OptimizeForEndUserLocation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFleetMetadataResponseSchema),
  postUpdateIdentityProviderConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateIdentityProviderConfiguration',
      description: 'Updates the identity provider configuration for the fleet.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        IdentityProviderType: v.pipe(
          v.literal('SAML'),
          v.description('The type of identity provider.'),
        ),
        IdentityProviderSamlMetadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800)),
            v.description(
              'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateIdentityProviderConfigurationResponseSchema),
}
