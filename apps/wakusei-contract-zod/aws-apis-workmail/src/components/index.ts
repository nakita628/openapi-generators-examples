import * as z from 'zod'

export const AssociateDelegateToResourceResponseSchema = z.object({})

export type AssociateDelegateToResourceResponseSchema = z.infer<
  typeof AssociateDelegateToResourceResponseSchema
>

export const OrganizationIdSchema = z
  .string()
  .regex(/^m-[0-9a-f]{32}$/)
  .length(34)

export type OrganizationIdSchema = z.infer<typeof OrganizationIdSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/^r-[0-9a-f]{32}$/)
  .length(34)

export type ResourceIdSchema = z.infer<typeof ResourceIdSchema>

export const WorkMailIdentifierSchema = z.string().min(12).max(256)

export type WorkMailIdentifierSchema = z.infer<typeof WorkMailIdentifierSchema>

export const AssociateDelegateToResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization under which the resource exists.' }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The resource for which members (users or groups) are associated.' }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The member (user or group) to associate to the resource.' }),
  ),
})

export type AssociateDelegateToResourceRequestSchema = z.infer<
  typeof AssociateDelegateToResourceRequestSchema
>

export const EntityNotFoundExceptionSchema = z.any()

export type EntityNotFoundExceptionSchema = z.infer<typeof EntityNotFoundExceptionSchema>

export const EntityStateExceptionSchema = z.any()

export type EntityStateExceptionSchema = z.infer<typeof EntityStateExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterExceptionSchema = z.infer<typeof InvalidParameterExceptionSchema>

export const OrganizationNotFoundExceptionSchema = z.any()

export type OrganizationNotFoundExceptionSchema = z.infer<
  typeof OrganizationNotFoundExceptionSchema
>

export const OrganizationStateExceptionSchema = z.any()

export type OrganizationStateExceptionSchema = z.infer<typeof OrganizationStateExceptionSchema>

export const AssociateMemberToGroupResponseSchema = z.object({})

export type AssociateMemberToGroupResponseSchema = z.infer<
  typeof AssociateMemberToGroupResponseSchema
>

export const AssociateMemberToGroupRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization under which the group exists.' }),
  ),
  GroupId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The group to which the member (user or group) is associated.' }),
  ),
  MemberId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The member (user or group) to associate to the group.' }),
  ),
})

export type AssociateMemberToGroupRequestSchema = z.infer<
  typeof AssociateMemberToGroupRequestSchema
>

export const DirectoryServiceAuthenticationFailedExceptionSchema = z.any()

export type DirectoryServiceAuthenticationFailedExceptionSchema = z.infer<
  typeof DirectoryServiceAuthenticationFailedExceptionSchema
>

export const DirectoryUnavailableExceptionSchema = z.any()

export type DirectoryUnavailableExceptionSchema = z.infer<
  typeof DirectoryUnavailableExceptionSchema
>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationExceptionSchema = z.infer<
  typeof UnsupportedOperationExceptionSchema
>

export const ImpersonationTokenSchema = z
  .string()
  .regex(/[\x21-\x7e]+/)
  .min(1)
  .max(256)

export type ImpersonationTokenSchema = z.infer<typeof ImpersonationTokenSchema>

export const ExpiresInSchema = z.int()

export type ExpiresInSchema = z.infer<typeof ExpiresInSchema>

export const AssumeImpersonationRoleResponseSchema = z.object({
  Token: z
    .intersection(
      ImpersonationTokenSchema,
      z.any().meta({ description: 'The authentication token for the impersonation role.' }),
    )
    .exactOptional(),
  ExpiresIn: z
    .intersection(
      ExpiresInSchema,
      z.any().meta({ description: "The authentication token's validity, in seconds." }),
    )
    .exactOptional(),
})

export type AssumeImpersonationRoleResponseSchema = z.infer<
  typeof AssumeImpersonationRoleResponseSchema
>

export const ImpersonationRoleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type ImpersonationRoleIdSchema = z.infer<typeof ImpersonationRoleIdSchema>

export const AssumeImpersonationRoleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The WorkMail organization under which the impersonation role will be assumed.',
      }),
  ),
  ImpersonationRoleId: z.intersection(
    ImpersonationRoleIdSchema,
    z.any().meta({ description: 'The impersonation role ID to assume.' }),
  ),
})

export type AssumeImpersonationRoleRequestSchema = z.infer<
  typeof AssumeImpersonationRoleRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CancelMailboxExportJobResponseSchema = z.object({})

export type CancelMailboxExportJobResponseSchema = z.infer<
  typeof CancelMailboxExportJobResponseSchema
>

export const IdempotencyClientTokenSchema = z
  .string()
  .regex(/[\x21-\x7e]+/)
  .min(1)
  .max(128)

export type IdempotencyClientTokenSchema = z.infer<typeof IdempotencyClientTokenSchema>

export const MailboxExportJobIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(63)

export type MailboxExportJobIdSchema = z.infer<typeof MailboxExportJobIdSchema>

export const CancelMailboxExportJobRequestSchema = z.object({
  ClientToken: z.intersection(
    IdempotencyClientTokenSchema,
    z.any().meta({ description: 'The idempotency token for the client request.' }),
  ),
  JobId: z.intersection(MailboxExportJobIdSchema, z.any().meta({ description: 'The job ID.' })),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
})

export type CancelMailboxExportJobRequestSchema = z.infer<
  typeof CancelMailboxExportJobRequestSchema
>

export const CreateAliasResponseSchema = z.object({})

export type CreateAliasResponseSchema = z.infer<typeof CreateAliasResponseSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(1)
  .max(254)

export type EmailAddressSchema = z.infer<typeof EmailAddressSchema>

export const CreateAliasRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The organization under which the member (user or group) exists.' }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The member (user or group) to which this alias is added.' }),
  ),
  Alias: z.intersection(
    EmailAddressSchema,
    z.any().meta({ description: 'The alias to add to the member set.' }),
  ),
})

export type CreateAliasRequestSchema = z.infer<typeof CreateAliasRequestSchema>

export const EmailAddressInUseExceptionSchema = z.any()

export type EmailAddressInUseExceptionSchema = z.infer<typeof EmailAddressInUseExceptionSchema>

export const MailDomainNotFoundExceptionSchema = z.any()

export type MailDomainNotFoundExceptionSchema = z.infer<typeof MailDomainNotFoundExceptionSchema>

export const MailDomainStateExceptionSchema = z.any()

export type MailDomainStateExceptionSchema = z.infer<typeof MailDomainStateExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const CreateAvailabilityConfigurationResponseSchema = z.object({})

export type CreateAvailabilityConfigurationResponseSchema = z.infer<
  typeof CreateAvailabilityConfigurationResponseSchema
>

export const DomainNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(3)
  .max(255)

export type DomainNameSchema = z.infer<typeof DomainNameSchema>

export const UrlSchema = z
  .string()
  .regex(/https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?\/.*/)
  .max(256)

export type UrlSchema = z.infer<typeof UrlSchema>

export const ExternalUserNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .max(256)

export type ExternalUserNameSchema = z.infer<typeof ExternalUserNameSchema>

export const PasswordSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .max(256)

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const EwsAvailabilityProviderSchema = z
  .object({
    EwsEndpoint: z.intersection(
      UrlSchema,
      z.any().meta({ description: 'The endpoint of the remote EWS server.' }),
    ),
    EwsUsername: z.intersection(
      ExternalUserNameSchema,
      z.any().meta({ description: 'The username used to authenticate the remote EWS server.' }),
    ),
    EwsPassword: z.intersection(
      PasswordSchema,
      z.any().meta({ description: 'The password used to authenticate the remote EWS server.' }),
    ),
  })
  .meta({
    description:
      'Describes an EWS based availability provider. This is only used as input to the service.',
  })

export type EwsAvailabilityProviderSchema = z.infer<typeof EwsAvailabilityProviderSchema>

export const LambdaArnSchema = z
  .string()
  .regex(
    /arn:aws:lambda:[a-z]{2}-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9\-_\.]+(:(\$LATEST|[a-zA-Z0-9\-_]+))?/,
  )
  .min(49)
  .max(256)

export type LambdaArnSchema = z.infer<typeof LambdaArnSchema>

export const LambdaAvailabilityProviderSchema = z
  .object({
    LambdaArn: z.intersection(
      LambdaArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
        }),
    ),
  })
  .meta({ description: 'Describes a Lambda based availability provider.' })

export type LambdaAvailabilityProviderSchema = z.infer<typeof LambdaAvailabilityProviderSchema>

export const CreateAvailabilityConfigurationRequestSchema = z.object({
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'An idempotent token that ensures that an API request is executed only once.',
        }),
    )
    .exactOptional(),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The domain to which the provider applies.' }),
  ),
  EwsProvider: z
    .intersection(
      EwsAvailabilityProviderSchema,
      z
        .any()
        .meta({
          description:
            'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        }),
    )
    .exactOptional(),
  LambdaProvider: z
    .intersection(
      LambdaAvailabilityProviderSchema,
      z
        .any()
        .meta({
          description:
            'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateAvailabilityConfigurationRequestSchema = z.infer<
  typeof CreateAvailabilityConfigurationRequestSchema
>

export const NameAvailabilityExceptionSchema = z.any()

export type NameAvailabilityExceptionSchema = z.infer<typeof NameAvailabilityExceptionSchema>

export const CreateGroupResponseSchema = z.object({
  GroupId: z
    .intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier of the group.' }),
    )
    .exactOptional(),
})

export type CreateGroupResponseSchema = z.infer<typeof CreateGroupResponseSchema>

export const GroupNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type GroupNameSchema = z.infer<typeof GroupNameSchema>

export const CreateGroupRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization under which the group is to be created.' }),
  ),
  Name: z.intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' })),
})

export type CreateGroupRequestSchema = z.infer<typeof CreateGroupRequestSchema>

export const ReservedNameExceptionSchema = z.any()

export type ReservedNameExceptionSchema = z.infer<typeof ReservedNameExceptionSchema>

export const CreateImpersonationRoleResponseSchema = z.object({
  ImpersonationRoleId: z
    .intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The new impersonation role ID.' }),
    )
    .exactOptional(),
})

export type CreateImpersonationRoleResponseSchema = z.infer<
  typeof CreateImpersonationRoleResponseSchema
>

export const ImpersonationRoleNameSchema = z
  .string()
  .regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(64)

export type ImpersonationRoleNameSchema = z.infer<typeof ImpersonationRoleNameSchema>

export const ImpersonationRoleTypeSchema = z.enum(['FULL_ACCESS', 'READ_ONLY'])

export type ImpersonationRoleTypeSchema = z.infer<typeof ImpersonationRoleTypeSchema>

export const ImpersonationRoleDescriptionSchema = z
  .string()
  .regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(256)

export type ImpersonationRoleDescriptionSchema = z.infer<typeof ImpersonationRoleDescriptionSchema>

export const ImpersonationRuleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type ImpersonationRuleIdSchema = z.infer<typeof ImpersonationRuleIdSchema>

export const ImpersonationRuleNameSchema = z
  .string()
  .regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(64)

export type ImpersonationRuleNameSchema = z.infer<typeof ImpersonationRuleNameSchema>

export const ImpersonationRuleDescriptionSchema = z
  .string()
  .regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(256)

export type ImpersonationRuleDescriptionSchema = z.infer<typeof ImpersonationRuleDescriptionSchema>

export const AccessEffectSchema = z.enum(['ALLOW', 'DENY'])

export type AccessEffectSchema = z.infer<typeof AccessEffectSchema>

export const EntityIdentifierSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+@-]+/)
  .min(1)
  .max(256)

export type EntityIdentifierSchema = z.infer<typeof EntityIdentifierSchema>

export const TargetUsersSchema = z.array(EntityIdentifierSchema).min(1).max(10)

export type TargetUsersSchema = z.infer<typeof TargetUsersSchema>

export const ImpersonationRuleSchema = z
  .object({
    ImpersonationRuleId: z.intersection(
      ImpersonationRuleIdSchema,
      z.any().meta({ description: 'The identifier of the rule.' }),
    ),
    Name: z
      .intersection(ImpersonationRuleNameSchema, z.any().meta({ description: 'The rule name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ImpersonationRuleDescriptionSchema,
        z.any().meta({ description: 'The rule description.' }),
      )
      .exactOptional(),
    Effect: z.intersection(
      AccessEffectSchema,
      z
        .any()
        .meta({
          description:
            'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
        }),
    ),
    TargetUsers: z
      .intersection(
        TargetUsersSchema,
        z.any().meta({ description: 'A list of user IDs that match the rule.' }),
      )
      .exactOptional(),
    NotTargetUsers: z
      .intersection(
        TargetUsersSchema,
        z.any().meta({ description: "A list of user IDs that don't match the rule." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rules for the given impersonation role.' })

export type ImpersonationRuleSchema = z.infer<typeof ImpersonationRuleSchema>

export const ImpersonationRuleListSchema = z.array(ImpersonationRuleSchema).min(0).max(10)

export type ImpersonationRuleListSchema = z.infer<typeof ImpersonationRuleListSchema>

export const CreateImpersonationRoleRequestSchema = z.object({
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token for the client request.' }),
    )
    .exactOptional(),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization to create the new impersonation role within.',
      }),
  ),
  Name: z.intersection(
    ImpersonationRoleNameSchema,
    z.any().meta({ description: 'The name of the new impersonation role.' }),
  ),
  Type: z.intersection(
    ImpersonationRoleTypeSchema,
    z
      .any()
      .meta({
        description:
          "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
      }),
  ),
  Description: z
    .intersection(
      ImpersonationRoleDescriptionSchema,
      z.any().meta({ description: 'The description of the new impersonation role.' }),
    )
    .exactOptional(),
  Rules: z.intersection(
    ImpersonationRuleListSchema,
    z.any().meta({ description: 'The list of rules for the impersonation role.' }),
  ),
})

export type CreateImpersonationRoleRequestSchema = z.infer<
  typeof CreateImpersonationRoleRequestSchema
>

export const MobileDeviceAccessRuleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type MobileDeviceAccessRuleIdSchema = z.infer<typeof MobileDeviceAccessRuleIdSchema>

export const CreateMobileDeviceAccessRuleResponseSchema = z.object({
  MobileDeviceAccessRuleId: z
    .intersection(
      MobileDeviceAccessRuleIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the newly created mobile device access rule.' }),
    )
    .exactOptional(),
})

export type CreateMobileDeviceAccessRuleResponseSchema = z.infer<
  typeof CreateMobileDeviceAccessRuleResponseSchema
>

export const MobileDeviceAccessRuleNameSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(64)

export type MobileDeviceAccessRuleNameSchema = z.infer<typeof MobileDeviceAccessRuleNameSchema>

export const MobileDeviceAccessRuleDescriptionSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(256)

export type MobileDeviceAccessRuleDescriptionSchema = z.infer<
  typeof MobileDeviceAccessRuleDescriptionSchema
>

export const MobileDeviceAccessRuleEffectSchema = z.enum(['ALLOW', 'DENY'])

export type MobileDeviceAccessRuleEffectSchema = z.infer<typeof MobileDeviceAccessRuleEffectSchema>

export const DeviceTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type DeviceTypeSchema = z.infer<typeof DeviceTypeSchema>

export const DeviceTypeListSchema = z.array(DeviceTypeSchema).min(1).max(10)

export type DeviceTypeListSchema = z.infer<typeof DeviceTypeListSchema>

export const DeviceModelSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type DeviceModelSchema = z.infer<typeof DeviceModelSchema>

export const DeviceModelListSchema = z.array(DeviceModelSchema).min(1).max(10)

export type DeviceModelListSchema = z.infer<typeof DeviceModelListSchema>

export const DeviceOperatingSystemSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type DeviceOperatingSystemSchema = z.infer<typeof DeviceOperatingSystemSchema>

export const DeviceOperatingSystemListSchema = z.array(DeviceOperatingSystemSchema).min(1).max(10)

export type DeviceOperatingSystemListSchema = z.infer<typeof DeviceOperatingSystemListSchema>

export const DeviceUserAgentSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type DeviceUserAgentSchema = z.infer<typeof DeviceUserAgentSchema>

export const DeviceUserAgentListSchema = z.array(DeviceUserAgentSchema).min(1).max(10)

export type DeviceUserAgentListSchema = z.infer<typeof DeviceUserAgentListSchema>

export const CreateMobileDeviceAccessRuleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The WorkMail organization under which the rule will be created.' }),
  ),
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token for the client request.' }),
    )
    .exactOptional(),
  Name: z.intersection(
    MobileDeviceAccessRuleNameSchema,
    z.any().meta({ description: 'The rule name.' }),
  ),
  Description: z
    .intersection(
      MobileDeviceAccessRuleDescriptionSchema,
      z.any().meta({ description: 'The rule description.' }),
    )
    .exactOptional(),
  Effect: z.intersection(
    MobileDeviceAccessRuleEffectSchema,
    z
      .any()
      .meta({
        description:
          'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      }),
  ),
  DeviceTypes: z
    .intersection(
      DeviceTypeListSchema,
      z.any().meta({ description: 'Device types that the rule will match.' }),
    )
    .exactOptional(),
  NotDeviceTypes: z
    .intersection(
      DeviceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'Device types that the rule <b>will not</b> match. All other device types will match.',
        }),
    )
    .exactOptional(),
  DeviceModels: z
    .intersection(
      DeviceModelListSchema,
      z.any().meta({ description: 'Device models that the rule will match.' }),
    )
    .exactOptional(),
  NotDeviceModels: z
    .intersection(
      DeviceModelListSchema,
      z
        .any()
        .meta({
          description:
            'Device models that the rule <b>will not</b> match. All other device models will match.',
        }),
    )
    .exactOptional(),
  DeviceOperatingSystems: z
    .intersection(
      DeviceOperatingSystemListSchema,
      z.any().meta({ description: 'Device operating systems that the rule will match.' }),
    )
    .exactOptional(),
  NotDeviceOperatingSystems: z
    .intersection(
      DeviceOperatingSystemListSchema,
      z
        .any()
        .meta({
          description:
            'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
        }),
    )
    .exactOptional(),
  DeviceUserAgents: z
    .intersection(
      DeviceUserAgentListSchema,
      z.any().meta({ description: 'Device user agents that the rule will match.' }),
    )
    .exactOptional(),
  NotDeviceUserAgents: z
    .intersection(
      DeviceUserAgentListSchema,
      z
        .any()
        .meta({
          description:
            'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
        }),
    )
    .exactOptional(),
})

export type CreateMobileDeviceAccessRuleRequestSchema = z.infer<
  typeof CreateMobileDeviceAccessRuleRequestSchema
>

export const CreateOrganizationResponseSchema = z.object({
  OrganizationId: z
    .intersection(OrganizationIdSchema, z.any().meta({ description: 'The organization ID.' }))
    .exactOptional(),
})

export type CreateOrganizationResponseSchema = z.infer<typeof CreateOrganizationResponseSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{10}$/)
  .length(12)

export type DirectoryIdSchema = z.infer<typeof DirectoryIdSchema>

export const OrganizationNameSchema = z
  .string()
  .regex(/^(?!d-)([\da-zA-Z]+)([-][\da-zA-Z]+)*/)
  .min(1)
  .max(62)

export type OrganizationNameSchema = z.infer<typeof OrganizationNameSchema>

export const HostedZoneIdSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(1)
  .max(32)

export type HostedZoneIdSchema = z.infer<typeof HostedZoneIdSchema>

export const DomainSchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The fully qualified domain name.' }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        HostedZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
  })

export type DomainSchema = z.infer<typeof DomainSchema>

export const DomainsSchema = z.array(DomainSchema).min(0).max(5)

export type DomainsSchema = z.infer<typeof DomainsSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}/)
  .min(20)
  .max(2048)

export type KmsKeyArnSchema = z.infer<typeof KmsKeyArnSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const CreateOrganizationRequestSchema = z.object({
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The AWS Directory Service directory ID.' }),
    )
    .exactOptional(),
  Alias: z.intersection(
    OrganizationNameSchema,
    z.any().meta({ description: 'The organization alias.' }),
  ),
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token associated with the request.' }),
    )
    .exactOptional(),
  Domains: z
    .intersection(
      DomainsSchema,
      z.any().meta({ description: 'The email domains to associate with the organization.' }),
    )
    .exactOptional(),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.',
        }),
    )
    .exactOptional(),
  EnableInteroperability: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
        }),
    )
    .exactOptional(),
})

export type CreateOrganizationRequestSchema = z.infer<typeof CreateOrganizationRequestSchema>

export const DirectoryInUseExceptionSchema = z.any()

export type DirectoryInUseExceptionSchema = z.infer<typeof DirectoryInUseExceptionSchema>

export const CreateResourceResponseSchema = z.object({
  ResourceId: z
    .intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier of the new resource.' }),
    )
    .exactOptional(),
})

export type CreateResourceResponseSchema = z.infer<typeof CreateResourceResponseSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .min(1)
  .max(20)

export type ResourceNameSchema = z.infer<typeof ResourceNameSchema>

export const ResourceTypeSchema = z.enum(['ROOM', 'EQUIPMENT'])

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const CreateResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier associated with the organization for which the resource is created.',
      }),
  ),
  Name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the new resource.' }),
  ),
  Type: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
      }),
  ),
})

export type CreateResourceRequestSchema = z.infer<typeof CreateResourceRequestSchema>

export const CreateUserResponseSchema = z.object({
  UserId: z
    .intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the new user.' }),
    )
    .exactOptional(),
})

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchema>

export const UserNameSchema = z
  .string()
  .regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .min(1)
  .max(64)

export type UserNameSchema = z.infer<typeof UserNameSchema>

export const StringSchema = z.string().max(256)

export type StringSchema = z.infer<typeof StringSchema>

export const CreateUserRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the organization for which the user is created.' }),
  ),
  Name: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description:
          'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
      }),
  ),
  DisplayName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The display name for the new user.' }),
  ),
  Password: z.intersection(
    PasswordSchema,
    z.any().meta({ description: 'The password for the new user.' }),
  ),
})

export type CreateUserRequestSchema = z.infer<typeof CreateUserRequestSchema>

export const InvalidPasswordExceptionSchema = z.any()

export type InvalidPasswordExceptionSchema = z.infer<typeof InvalidPasswordExceptionSchema>

export const DeleteAccessControlRuleResponseSchema = z.object({})

export type DeleteAccessControlRuleResponseSchema = z.infer<
  typeof DeleteAccessControlRuleResponseSchema
>

export const AccessControlRuleNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type AccessControlRuleNameSchema = z.infer<typeof AccessControlRuleNameSchema>

export const DeleteAccessControlRuleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier for the organization.' }),
  ),
  Name: z.intersection(
    AccessControlRuleNameSchema,
    z.any().meta({ description: 'The name of the access control rule.' }),
  ),
})

export type DeleteAccessControlRuleRequestSchema = z.infer<
  typeof DeleteAccessControlRuleRequestSchema
>

export const DeleteAliasResponseSchema = z.object({})

export type DeleteAliasResponseSchema = z.infer<typeof DeleteAliasResponseSchema>

export const DeleteAliasRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the user exists.' }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the member (user or group) from which to have the aliases removed.',
      }),
  ),
  Alias: z.intersection(
    EmailAddressSchema,
    z
      .any()
      .meta({
        description:
          "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
      }),
  ),
})

export type DeleteAliasRequestSchema = z.infer<typeof DeleteAliasRequestSchema>

export const DeleteAvailabilityConfigurationResponseSchema = z.object({})

export type DeleteAvailabilityConfigurationResponseSchema = z.infer<
  typeof DeleteAvailabilityConfigurationResponseSchema
>

export const DeleteAvailabilityConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
      }),
  ),
})

export type DeleteAvailabilityConfigurationRequestSchema = z.infer<
  typeof DeleteAvailabilityConfigurationRequestSchema
>

export const DeleteEmailMonitoringConfigurationResponseSchema = z.object({})

export type DeleteEmailMonitoringConfigurationResponseSchema = z.infer<
  typeof DeleteEmailMonitoringConfigurationResponseSchema
>

export const DeleteEmailMonitoringConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the organization from which the email monitoring configuration is deleted.',
      }),
  ),
})

export type DeleteEmailMonitoringConfigurationRequestSchema = z.infer<
  typeof DeleteEmailMonitoringConfigurationRequestSchema
>

export const DeleteGroupResponseSchema = z.object({})

export type DeleteGroupResponseSchema = z.infer<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization that contains the group.' }),
  ),
  GroupId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier of the group to be deleted.' }),
  ),
})

export type DeleteGroupRequestSchema = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteImpersonationRoleResponseSchema = z.object({})

export type DeleteImpersonationRoleResponseSchema = z.infer<
  typeof DeleteImpersonationRoleResponseSchema
>

export const DeleteImpersonationRoleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization from which to delete the impersonation role.',
      }),
  ),
  ImpersonationRoleId: z.intersection(
    ImpersonationRoleIdSchema,
    z.any().meta({ description: 'The ID of the impersonation role to delete.' }),
  ),
})

export type DeleteImpersonationRoleRequestSchema = z.infer<
  typeof DeleteImpersonationRoleRequestSchema
>

export const DeleteMailboxPermissionsResponseSchema = z.object({})

export type DeleteMailboxPermissionsResponseSchema = z.infer<
  typeof DeleteMailboxPermissionsResponseSchema
>

export const DeleteMailboxPermissionsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the organization under which the member (user or group) exists.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({ description: 'The identifier of the member (user or group) that owns the mailbox.' }),
  ),
  GranteeId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the member (user or group) for which to delete granted permissions.',
      }),
  ),
})

export type DeleteMailboxPermissionsRequestSchema = z.infer<
  typeof DeleteMailboxPermissionsRequestSchema
>

export const DeleteMobileDeviceAccessOverrideResponseSchema = z.object({})

export type DeleteMobileDeviceAccessOverrideResponseSchema = z.infer<
  typeof DeleteMobileDeviceAccessOverrideResponseSchema
>

export const DeviceIdSchema = z
  .string()
  .regex(/[A-Za-z0-9]+/)
  .min(1)
  .max(32)

export type DeviceIdSchema = z.infer<typeof DeviceIdSchema>

export const DeleteMobileDeviceAccessOverrideRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization for which the access override will be deleted.',
      }),
  ),
  UserId: z.intersection(
    EntityIdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
  ),
  DeviceId: z.intersection(
    DeviceIdSchema,
    z
      .any()
      .meta({
        description:
          'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
      }),
  ),
})

export type DeleteMobileDeviceAccessOverrideRequestSchema = z.infer<
  typeof DeleteMobileDeviceAccessOverrideRequestSchema
>

export const DeleteMobileDeviceAccessRuleResponseSchema = z.object({})

export type DeleteMobileDeviceAccessRuleResponseSchema = z.infer<
  typeof DeleteMobileDeviceAccessRuleResponseSchema
>

export const DeleteMobileDeviceAccessRuleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The WorkMail organization under which the rule will be deleted.' }),
  ),
  MobileDeviceAccessRuleId: z.intersection(
    MobileDeviceAccessRuleIdSchema,
    z.any().meta({ description: 'The identifier of the rule to be deleted.' }),
  ),
})

export type DeleteMobileDeviceAccessRuleRequestSchema = z.infer<
  typeof DeleteMobileDeviceAccessRuleRequestSchema
>

export const DeleteOrganizationResponseSchema = z.object({
  OrganizationId: z
    .intersection(OrganizationIdSchema, z.any().meta({ description: 'The organization ID.' }))
    .exactOptional(),
  State: z
    .intersection(StringSchema, z.any().meta({ description: 'The state of the organization.' }))
    .exactOptional(),
})

export type DeleteOrganizationResponseSchema = z.infer<typeof DeleteOrganizationResponseSchema>

export const DeleteOrganizationRequestSchema = z.object({
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token associated with the request.' }),
    )
    .exactOptional(),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
  DeleteDirectory: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'If true, deletes the AWS Directory Service directory associated with the organization.',
      }),
  ),
})

export type DeleteOrganizationRequestSchema = z.infer<typeof DeleteOrganizationRequestSchema>

export const DeleteResourceResponseSchema = z.object({})

export type DeleteResourceResponseSchema = z.infer<typeof DeleteResourceResponseSchema>

export const DeleteResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier associated with the organization from which the resource is deleted.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the resource to be deleted.' }),
  ),
})

export type DeleteResourceRequestSchema = z.infer<typeof DeleteResourceRequestSchema>

export const DeleteRetentionPolicyResponseSchema = z.object({})

export type DeleteRetentionPolicyResponseSchema = z.infer<
  typeof DeleteRetentionPolicyResponseSchema
>

export const ShortStringSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type ShortStringSchema = z.infer<typeof ShortStringSchema>

export const DeleteRetentionPolicyRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
  Id: z.intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy ID.' })),
})

export type DeleteRetentionPolicyRequestSchema = z.infer<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteUserResponseSchema = z.object({})

export type DeleteUserResponseSchema = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization that contains the user to be deleted.' }),
  ),
  UserId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier of the user to be deleted.' }),
  ),
})

export type DeleteUserRequestSchema = z.infer<typeof DeleteUserRequestSchema>

export const DeregisterFromWorkMailResponseSchema = z.object({})

export type DeregisterFromWorkMailResponseSchema = z.infer<
  typeof DeregisterFromWorkMailResponseSchema
>

export const DeregisterFromWorkMailRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the organization under which the WorkMail entity exists.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the member (user or group) to be updated.' }),
  ),
})

export type DeregisterFromWorkMailRequestSchema = z.infer<
  typeof DeregisterFromWorkMailRequestSchema
>

export const DeregisterMailDomainResponseSchema = z.object({})

export type DeregisterMailDomainResponseSchema = z.infer<typeof DeregisterMailDomainResponseSchema>

export const WorkMailDomainNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(3)
  .max(209)

export type WorkMailDomainNameSchema = z.infer<typeof WorkMailDomainNameSchema>

export const DeregisterMailDomainRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization for which the domain will be deregistered.',
      }),
  ),
  DomainName: z.intersection(
    WorkMailDomainNameSchema,
    z.any().meta({ description: 'The domain to deregister in WorkMail and SES.' }),
  ),
})

export type DeregisterMailDomainRequestSchema = z.infer<typeof DeregisterMailDomainRequestSchema>

export const MailDomainInUseExceptionSchema = z.any()

export type MailDomainInUseExceptionSchema = z.infer<typeof MailDomainInUseExceptionSchema>

export const InvalidCustomSesConfigurationExceptionSchema = z.any()

export type InvalidCustomSesConfigurationExceptionSchema = z.infer<
  typeof InvalidCustomSesConfigurationExceptionSchema
>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const LogGroupArnSchema = z
  .string()
  .regex(/arn:aws:logs:[a-z\-0-9]*:[0-9]{12}:log-group:([\.\-_\/#A-Za-z0-9]+):\*$/)
  .min(47)
  .max(562)

export type LogGroupArnSchema = z.infer<typeof LogGroupArnSchema>

export const DescribeEmailMonitoringConfigurationResponseSchema = z.object({
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
        }),
    )
    .exactOptional(),
  LogGroupArn: z
    .intersection(
      LogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
        }),
    )
    .exactOptional(),
})

export type DescribeEmailMonitoringConfigurationResponseSchema = z.infer<
  typeof DescribeEmailMonitoringConfigurationResponseSchema
>

export const DescribeEmailMonitoringConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the organization for which the email monitoring configuration is described.',
      }),
  ),
})

export type DescribeEmailMonitoringConfigurationRequestSchema = z.infer<
  typeof DescribeEmailMonitoringConfigurationRequestSchema
>

export const EntityStateSchema = z.enum(['ENABLED', 'DISABLED', 'DELETED'])

export type EntityStateSchema = z.infer<typeof EntityStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const DescribeGroupResponseSchema = z.object({
  GroupId: z
    .intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier of the described group.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      GroupNameSchema,
      z.any().meta({ description: 'The name of the described group.' }),
    )
    .exactOptional(),
  Email: z
    .intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The email of the described group.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EntityStateSchema,
      z
        .any()
        .meta({
          description:
            'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        }),
    )
    .exactOptional(),
  EnabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
  DisabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
})

export type DescribeGroupResponseSchema = z.infer<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the group exists.' }),
  ),
  GroupId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the group to be described.' }),
  ),
})

export type DescribeGroupRequestSchema = z.infer<typeof DescribeGroupRequestSchema>

export const DescribeInboundDmarcSettingsResponseSchema = z.object({
  Enforced: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Lists the enforcement setting of the applied policy.' }),
    )
    .exactOptional(),
})

export type DescribeInboundDmarcSettingsResponseSchema = z.infer<
  typeof DescribeInboundDmarcSettingsResponseSchema
>

export const DescribeInboundDmarcSettingsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'Lists the ID of the given organization.' }),
  ),
})

export type DescribeInboundDmarcSettingsRequestSchema = z.infer<
  typeof DescribeInboundDmarcSettingsRequestSchema
>

export const DescriptionSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1023)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.-]+/)
  .min(1)
  .max(63)

export type S3BucketNameSchema = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/[A-Za-z0-9!_.*'()\/-]+/)
  .min(1)
  .max(1023)

export type S3ObjectKeySchema = z.infer<typeof S3ObjectKeySchema>

export const PercentageSchema = z.int().min(0).max(100)

export type PercentageSchema = z.infer<typeof PercentageSchema>

export const MailboxExportJobStateSchema = z.enum(['RUNNING', 'COMPLETED', 'FAILED', 'CANCELLED'])

export type MailboxExportJobStateSchema = z.infer<typeof MailboxExportJobStateSchema>

export const MailboxExportErrorInfoSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(1)
  .max(1024)

export type MailboxExportErrorInfoSchema = z.infer<typeof MailboxExportErrorInfoSchema>

export const DescribeMailboxExportJobResponseSchema = z.object({
  EntityId: z
    .intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the user or resource associated with the mailbox.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The mailbox export job description.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
        }),
    )
    .exactOptional(),
  KmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
        }),
    )
    .exactOptional(),
  S3BucketName: z
    .intersection(S3BucketNameSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
    .exactOptional(),
  S3Prefix: z
    .intersection(S3ObjectKeySchema, z.any().meta({ description: 'The S3 bucket prefix.' }))
    .exactOptional(),
  S3Path: z
    .intersection(
      S3ObjectKeySchema,
      z
        .any()
        .meta({
          description:
            'The path to the S3 bucket and file that the mailbox export job is exporting to.',
        }),
    )
    .exactOptional(),
  EstimatedProgress: z
    .intersection(
      PercentageSchema,
      z
        .any()
        .meta({
          description: 'The estimated progress of the mailbox export job, in percentage points.',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(
      MailboxExportJobStateSchema,
      z.any().meta({ description: 'The state of the mailbox export job.' }),
    )
    .exactOptional(),
  ErrorInfo: z
    .intersection(
      MailboxExportErrorInfoSchema,
      z.any().meta({ description: 'Error information for failed mailbox export jobs.' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The mailbox export job start timestamp.' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The mailbox export job end timestamp.' }),
    )
    .exactOptional(),
})

export type DescribeMailboxExportJobResponseSchema = z.infer<
  typeof DescribeMailboxExportJobResponseSchema
>

export const DescribeMailboxExportJobRequestSchema = z.object({
  JobId: z.intersection(
    MailboxExportJobIdSchema,
    z.any().meta({ description: 'The mailbox export job ID.' }),
  ),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
})

export type DescribeMailboxExportJobRequestSchema = z.infer<
  typeof DescribeMailboxExportJobRequestSchema
>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const DescribeOrganizationResponseSchema = z.object({
  OrganizationId: z
    .intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier of an organization.' }),
    )
    .exactOptional(),
  Alias: z
    .intersection(
      OrganizationNameSchema,
      z.any().meta({ description: 'The alias for an organization.' }),
    )
    .exactOptional(),
  State: z
    .intersection(StringSchema, z.any().meta({ description: 'The state of an organization.' }))
    .exactOptional(),
  DirectoryId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the directory associated with an WorkMail organization.',
        }),
    )
    .exactOptional(),
  DirectoryType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The type of directory associated with the WorkMail organization.' }),
    )
    .exactOptional(),
  DefaultMailDomain: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The default mail domain associated with the organization.' }),
    )
    .exactOptional(),
  CompletedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
        }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the organization.' }),
    )
    .exactOptional(),
})

export type DescribeOrganizationResponseSchema = z.infer<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier for the organization to be described.' }),
  ),
})

export type DescribeOrganizationRequestSchema = z.infer<typeof DescribeOrganizationRequestSchema>

export const BookingOptionsSchema = z
  .object({
    AutoAcceptRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
          }),
      )
      .exactOptional(),
    AutoDeclineRecurringRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: "The resource's ability to automatically decline any recurring requests.",
          }),
      )
      .exactOptional(),
    AutoDeclineConflictingRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The resource's ability to automatically decline any conflicting requests.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
  })

export type BookingOptionsSchema = z.infer<typeof BookingOptionsSchema>

export const DescribeResourceResponseSchema = z.object({
  ResourceId: z
    .intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier of the described resource.' }),
    )
    .exactOptional(),
  Email: z
    .intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The email of the described resource.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the described resource.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the described resource.' }),
    )
    .exactOptional(),
  BookingOptions: z
    .intersection(
      BookingOptionsSchema,
      z.any().meta({ description: 'The booking options for the described resource.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EntityStateSchema,
      z
        .any()
        .meta({
          description:
            'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
        }),
    )
    .exactOptional(),
  EnabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
  DisabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourceResponseSchema = z.infer<typeof DescribeResourceResponseSchema>

export const DescribeResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier associated with the organization for which the resource is described.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the resource to be described.' }),
  ),
})

export type DescribeResourceRequestSchema = z.infer<typeof DescribeResourceRequestSchema>

export const UserRoleSchema = z.enum(['USER', 'RESOURCE', 'SYSTEM_USER'])

export type UserRoleSchema = z.infer<typeof UserRoleSchema>

export const DescribeUserResponseSchema = z.object({
  UserId: z
    .intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the described user.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(UserNameSchema, z.any().meta({ description: 'The name for the user.' }))
    .exactOptional(),
  Email: z
    .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the user.' }))
    .exactOptional(),
  DisplayName: z
    .intersection(StringSchema, z.any().meta({ description: 'The display name of the user.' }))
    .exactOptional(),
  State: z
    .intersection(
      EntityStateSchema,
      z
        .any()
        .meta({
          description:
            'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        }),
    )
    .exactOptional(),
  UserRole: z
    .intersection(
      UserRoleSchema,
      z
        .any()
        .meta({
          description:
            'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
        }),
    )
    .exactOptional(),
  EnabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
  DisabledDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
        }),
    )
    .exactOptional(),
})

export type DescribeUserResponseSchema = z.infer<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the user exists.' }),
  ),
  UserId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the user to be described.' }),
  ),
})

export type DescribeUserRequestSchema = z.infer<typeof DescribeUserRequestSchema>

export const DisassociateDelegateFromResourceResponseSchema = z.object({})

export type DisassociateDelegateFromResourceResponseSchema = z.infer<
  typeof DisassociateDelegateFromResourceResponseSchema
>

export const DisassociateDelegateFromResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the organization under which the resource exists.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          "The identifier of the resource from which delegates' set members are removed. ",
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          "The identifier for the member (user, group) to be removed from the resource's delegates.",
      }),
  ),
})

export type DisassociateDelegateFromResourceRequestSchema = z.infer<
  typeof DisassociateDelegateFromResourceRequestSchema
>

export const DisassociateMemberFromGroupResponseSchema = z.object({})

export type DisassociateMemberFromGroupResponseSchema = z.infer<
  typeof DisassociateMemberFromGroupResponseSchema
>

export const DisassociateMemberFromGroupRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the group exists.' }),
  ),
  GroupId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the group from which members are removed.' }),
  ),
  MemberId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the member to be removed to the group.' }),
  ),
})

export type DisassociateMemberFromGroupRequestSchema = z.infer<
  typeof DisassociateMemberFromGroupRequestSchema
>

export const AccessControlRuleEffectSchema = z.enum(['ALLOW', 'DENY'])

export type AccessControlRuleEffectSchema = z.infer<typeof AccessControlRuleEffectSchema>

export const AccessControlRuleNameListSchema = z.array(AccessControlRuleNameSchema).min(0).max(10)

export type AccessControlRuleNameListSchema = z.infer<typeof AccessControlRuleNameListSchema>

export const GetAccessControlEffectResponseSchema = z.object({
  Effect: z
    .intersection(AccessControlRuleEffectSchema, z.any().meta({ description: 'The rule effect.' }))
    .exactOptional(),
  MatchedRules: z
    .intersection(
      AccessControlRuleNameListSchema,
      z
        .any()
        .meta({
          description: 'The rules that match the given parameters, resulting in an effect.',
        }),
    )
    .exactOptional(),
})

export type GetAccessControlEffectResponseSchema = z.infer<
  typeof GetAccessControlEffectResponseSchema
>

export const IpAddressSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .min(1)
  .max(15)

export type IpAddressSchema = z.infer<typeof IpAddressSchema>

export const AccessControlRuleActionSchema = z
  .string()
  .regex(/[a-zA-Z]+/)
  .min(1)
  .max(64)

export type AccessControlRuleActionSchema = z.infer<typeof AccessControlRuleActionSchema>

export const GetAccessControlEffectRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier for the organization.' }),
  ),
  IpAddress: z.intersection(IpAddressSchema, z.any().meta({ description: 'The IPv4 address.' })),
  Action: z.intersection(
    AccessControlRuleActionSchema,
    z
      .any()
      .meta({
        description:
          'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
      }),
  ),
  UserId: z
    .intersection(WorkMailIdentifierSchema, z.any().meta({ description: 'The user ID.' }))
    .exactOptional(),
  ImpersonationRoleId: z
    .intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The impersonation role ID.' }),
    )
    .exactOptional(),
})

export type GetAccessControlEffectRequestSchema = z.infer<
  typeof GetAccessControlEffectRequestSchema
>

export const FolderNameSchema = z.enum([
  'INBOX',
  'DELETED_ITEMS',
  'SENT_ITEMS',
  'DRAFTS',
  'JUNK_EMAIL',
])

export type FolderNameSchema = z.infer<typeof FolderNameSchema>

export const RetentionActionSchema = z.enum(['NONE', 'DELETE', 'PERMANENTLY_DELETE'])

export type RetentionActionSchema = z.infer<typeof RetentionActionSchema>

export const RetentionPeriodSchema = z.int().min(1).max(730)

export type RetentionPeriodSchema = z.infer<typeof RetentionPeriodSchema>

export const FolderConfigurationSchema = z
  .object({
    Name: z.intersection(FolderNameSchema, z.any().meta({ description: 'The folder name.' })),
    Action: z.intersection(
      RetentionActionSchema,
      z
        .any()
        .meta({
          description:
            'The action to take on the folder contents at the end of the folder configuration period.',
        }),
    ),
    Period: z
      .intersection(
        RetentionPeriodSchema,
        z
          .any()
          .meta({
            description: 'The number of days for which the folder-configuration action applies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "The configuration applied to an organization's folders by its retention policy.",
  })

export type FolderConfigurationSchema = z.infer<typeof FolderConfigurationSchema>

export const FolderConfigurationsSchema = z.array(FolderConfigurationSchema)

export type FolderConfigurationsSchema = z.infer<typeof FolderConfigurationsSchema>

export const GetDefaultRetentionPolicyResponseSchema = z.object({
  Id: z
    .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy ID.' }))
    .exactOptional(),
  Name: z
    .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy name.' }))
    .exactOptional(),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The retention policy description.' }))
    .exactOptional(),
  FolderConfigurations: z
    .intersection(
      FolderConfigurationsSchema,
      z.any().meta({ description: 'The retention policy folder configurations.' }),
    )
    .exactOptional(),
})

export type GetDefaultRetentionPolicyResponseSchema = z.infer<
  typeof GetDefaultRetentionPolicyResponseSchema
>

export const GetDefaultRetentionPolicyRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
})

export type GetDefaultRetentionPolicyRequestSchema = z.infer<
  typeof GetDefaultRetentionPolicyRequestSchema
>

export const GetImpersonationRoleResponseSchema = z.object({
  ImpersonationRoleId: z
    .intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The impersonation role ID.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ImpersonationRoleNameSchema,
      z.any().meta({ description: 'The impersonation role name.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ImpersonationRoleTypeSchema,
      z.any().meta({ description: 'The impersonation role type.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ImpersonationRoleDescriptionSchema,
      z.any().meta({ description: 'The impersonation role description.' }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      ImpersonationRuleListSchema,
      z.any().meta({ description: 'The list of rules for the given impersonation role.' }),
    )
    .exactOptional(),
  DateCreated: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the impersonation role was created.' }),
    )
    .exactOptional(),
  DateModified: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the impersonation role was last modified.' }),
    )
    .exactOptional(),
})

export type GetImpersonationRoleResponseSchema = z.infer<typeof GetImpersonationRoleResponseSchema>

export const GetImpersonationRoleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization from which to retrieve the impersonation role.',
      }),
  ),
  ImpersonationRoleId: z.intersection(
    ImpersonationRoleIdSchema,
    z.any().meta({ description: 'The impersonation role ID to retrieve.' }),
  ),
})

export type GetImpersonationRoleRequestSchema = z.infer<typeof GetImpersonationRoleRequestSchema>

export const ImpersonationMatchedRuleSchema = z
  .object({
    ImpersonationRuleId: z
      .intersection(
        ImpersonationRuleIdSchema,
        z.any().meta({ description: 'The ID of the rule that matched the input' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ImpersonationRuleNameSchema,
        z.any().meta({ description: 'The name of the rule that matched the input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The impersonation rule that matched the input.' })

export type ImpersonationMatchedRuleSchema = z.infer<typeof ImpersonationMatchedRuleSchema>

export const ImpersonationMatchedRuleListSchema = z
  .array(ImpersonationMatchedRuleSchema)
  .min(0)
  .max(10)

export type ImpersonationMatchedRuleListSchema = z.infer<typeof ImpersonationMatchedRuleListSchema>

export const GetImpersonationRoleEffectResponseSchema = z.object({
  Type: z
    .intersection(
      ImpersonationRoleTypeSchema,
      z.any().meta({ description: 'The impersonation role type.' }),
    )
    .exactOptional(),
  Effect: z
    .intersection(
      AccessEffectSchema,
      z
        .any()
        .meta({
          description:
            ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
        }),
    )
    .exactOptional(),
  MatchedRules: z
    .intersection(
      ImpersonationMatchedRuleListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the rules that match the input and produce the configured effect.',
        }),
    )
    .exactOptional(),
})

export type GetImpersonationRoleEffectResponseSchema = z.infer<
  typeof GetImpersonationRoleEffectResponseSchema
>

export const GetImpersonationRoleEffectRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The WorkMail organization where the impersonation role is defined.' }),
  ),
  ImpersonationRoleId: z.intersection(
    ImpersonationRoleIdSchema,
    z.any().meta({ description: 'The impersonation role ID to test.' }),
  ),
  TargetUser: z.intersection(
    EntityIdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
  ),
})

export type GetImpersonationRoleEffectRequestSchema = z.infer<
  typeof GetImpersonationRoleEffectRequestSchema
>

export const DnsRecordSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
          }),
      )
      .exactOptional(),
    Hostname: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The DNS hostname.- For example, <code>domain.example.com</code>.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value returned by the DNS for a query to that hostname and record type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A DNS record uploaded to your DNS provider.' })

export type DnsRecordSchema = z.infer<typeof DnsRecordSchema>

export const DnsRecordsSchema = z.array(DnsRecordSchema)

export type DnsRecordsSchema = z.infer<typeof DnsRecordsSchema>

export const DnsRecordVerificationStatusSchema = z.enum(['PENDING', 'VERIFIED', 'FAILED'])

export type DnsRecordVerificationStatusSchema = z.infer<typeof DnsRecordVerificationStatusSchema>

export const GetMailDomainResponseSchema = z.object({
  Records: z
    .intersection(
      DnsRecordsSchema,
      z
        .any()
        .meta({
          description:
            'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
        }),
    )
    .exactOptional(),
  IsTestDomain: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
        }),
    )
    .exactOptional(),
  IsDefault: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether the domain is the default domain for your organization.',
        }),
    )
    .exactOptional(),
  OwnershipVerificationStatus: z
    .intersection(
      DnsRecordVerificationStatusSchema,
      z.any().meta({ description: ' Indicates the status of the domain ownership verification.' }),
    )
    .exactOptional(),
  DkimVerificationStatus: z
    .intersection(
      DnsRecordVerificationStatusSchema,
      z.any().meta({ description: 'Indicates the status of a DKIM verification.' }),
    )
    .exactOptional(),
})

export type GetMailDomainResponseSchema = z.infer<typeof GetMailDomainResponseSchema>

export const GetMailDomainRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The WorkMail organization for which the domain is retrieved.' }),
  ),
  DomainName: z.intersection(
    WorkMailDomainNameSchema,
    z.any().meta({ description: 'The domain from which you want to retrieve details.' }),
  ),
})

export type GetMailDomainRequestSchema = z.infer<typeof GetMailDomainRequestSchema>

export const MailboxQuotaSchema = z.int().min(1)

export type MailboxQuotaSchema = z.infer<typeof MailboxQuotaSchema>

export const MailboxSizeSchema = z.number().min(0)

export type MailboxSizeSchema = z.infer<typeof MailboxSizeSchema>

export const GetMailboxDetailsResponseSchema = z.object({
  MailboxQuota: z
    .intersection(
      MailboxQuotaSchema,
      z
        .any()
        .meta({ description: 'The maximum allowed mailbox size, in MB, for the specified user.' }),
    )
    .exactOptional(),
  MailboxSize: z
    .intersection(
      MailboxSizeSchema,
      z.any().meta({ description: 'The current mailbox size, in MB, for the specified user.' }),
    )
    .exactOptional(),
})

export type GetMailboxDetailsResponseSchema = z.infer<typeof GetMailboxDetailsResponseSchema>

export const GetMailboxDetailsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the organization that contains the user whose mailbox details are being requested.',
      }),
  ),
  UserId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the user whose mailbox details are being requested.',
      }),
  ),
})

export type GetMailboxDetailsRequestSchema = z.infer<typeof GetMailboxDetailsRequestSchema>

export const MobileDeviceAccessMatchedRuleSchema = z
  .object({
    MobileDeviceAccessRuleId: z
      .intersection(
        MobileDeviceAccessRuleIdSchema,
        z.any().meta({ description: 'Identifier of the rule that a simulated user matches.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MobileDeviceAccessRuleNameSchema,
        z.any().meta({ description: 'Name of a rule that a simulated user matches.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rule that a simulated user matches.' })

export type MobileDeviceAccessMatchedRuleSchema = z.infer<
  typeof MobileDeviceAccessMatchedRuleSchema
>

export const MobileDeviceAccessMatchedRuleListSchema = z
  .array(MobileDeviceAccessMatchedRuleSchema)
  .min(0)
  .max(10)

export type MobileDeviceAccessMatchedRuleListSchema = z.infer<
  typeof MobileDeviceAccessMatchedRuleListSchema
>

export const GetMobileDeviceAccessEffectResponseSchema = z.object({
  Effect: z
    .intersection(
      MobileDeviceAccessRuleEffectSchema,
      z
        .any()
        .meta({
          description:
            'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
        }),
    )
    .exactOptional(),
  MatchedRules: z
    .intersection(
      MobileDeviceAccessMatchedRuleListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the rules which matched the simulated user input and produced the effect.',
        }),
    )
    .exactOptional(),
})

export type GetMobileDeviceAccessEffectResponseSchema = z.infer<
  typeof GetMobileDeviceAccessEffectResponseSchema
>

export const GetMobileDeviceAccessEffectRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The WorkMail organization to simulate the access effect for.' }),
  ),
  DeviceType: z
    .intersection(
      DeviceTypeSchema,
      z.any().meta({ description: 'Device type the simulated user will report.' }),
    )
    .exactOptional(),
  DeviceModel: z
    .intersection(
      DeviceModelSchema,
      z.any().meta({ description: 'Device model the simulated user will report.' }),
    )
    .exactOptional(),
  DeviceOperatingSystem: z
    .intersection(
      DeviceOperatingSystemSchema,
      z.any().meta({ description: 'Device operating system the simulated user will report.' }),
    )
    .exactOptional(),
  DeviceUserAgent: z
    .intersection(
      DeviceUserAgentSchema,
      z.any().meta({ description: 'Device user agent the simulated user will report.' }),
    )
    .exactOptional(),
})

export type GetMobileDeviceAccessEffectRequestSchema = z.infer<
  typeof GetMobileDeviceAccessEffectRequestSchema
>

export const GetMobileDeviceAccessOverrideResponseSchema = z.object({
  UserId: z
    .intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The WorkMail user to which the access override applies.' }),
    )
    .exactOptional(),
  DeviceId: z
    .intersection(
      DeviceIdSchema,
      z.any().meta({ description: 'The device to which the access override applies.' }),
    )
    .exactOptional(),
  Effect: z
    .intersection(
      MobileDeviceAccessRuleEffectSchema,
      z
        .any()
        .meta({
          description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      MobileDeviceAccessRuleDescriptionSchema,
      z.any().meta({ description: 'A description of the override.' }),
    )
    .exactOptional(),
  DateCreated: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the override was first created.' }),
    )
    .exactOptional(),
  DateModified: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the description was last modified.' }),
    )
    .exactOptional(),
})

export type GetMobileDeviceAccessOverrideResponseSchema = z.infer<
  typeof GetMobileDeviceAccessOverrideResponseSchema
>

export const GetMobileDeviceAccessOverrideRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The WorkMail organization to which you want to apply the override.' }),
  ),
  UserId: z.intersection(
    EntityIdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
  ),
  DeviceId: z.intersection(
    DeviceIdSchema,
    z
      .any()
      .meta({
        description:
          'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
      }),
  ),
})

export type GetMobileDeviceAccessOverrideRequestSchema = z.infer<
  typeof GetMobileDeviceAccessOverrideRequestSchema
>

export const AccessControlRuleDescriptionSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(0)
  .max(255)

export type AccessControlRuleDescriptionSchema = z.infer<typeof AccessControlRuleDescriptionSchema>

export const IpRangeSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\/([0-9]|[12][0-9]|3[0-2])$/,
  )
  .min(1)
  .max(18)

export type IpRangeSchema = z.infer<typeof IpRangeSchema>

export const IpRangeListSchema = z.array(IpRangeSchema).min(0).max(1024)

export type IpRangeListSchema = z.infer<typeof IpRangeListSchema>

export const ActionsListSchema = z.array(AccessControlRuleActionSchema).min(0).max(10)

export type ActionsListSchema = z.infer<typeof ActionsListSchema>

export const UserIdListSchema = z.array(WorkMailIdentifierSchema).min(0).max(10)

export type UserIdListSchema = z.infer<typeof UserIdListSchema>

export const ImpersonationRoleIdListSchema = z.array(ImpersonationRoleIdSchema).min(0).max(10)

export type ImpersonationRoleIdListSchema = z.infer<typeof ImpersonationRoleIdListSchema>

export const AccessControlRuleSchema = z
  .object({
    Name: z
      .intersection(AccessControlRuleNameSchema, z.any().meta({ description: 'The rule name.' }))
      .exactOptional(),
    Effect: z
      .intersection(
        AccessControlRuleEffectSchema,
        z.any().meta({ description: 'The rule effect.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AccessControlRuleDescriptionSchema,
        z.any().meta({ description: 'The rule description.' }),
      )
      .exactOptional(),
    IpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to include in the rule.' }),
      )
      .exactOptional(),
    NotIpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    NotActions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    UserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotUserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to exclude from the rule.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the rule was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the rule was modified.' }),
      )
      .exactOptional(),
    ImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to exclude from the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A rule that controls access to an WorkMail organization.' })

export type AccessControlRuleSchema = z.infer<typeof AccessControlRuleSchema>

export const AccessControlRulesListSchema = z.array(AccessControlRuleSchema).min(0).max(10)

export type AccessControlRulesListSchema = z.infer<typeof AccessControlRulesListSchema>

export const ListAccessControlRulesResponseSchema = z.object({
  Rules: z
    .intersection(
      AccessControlRulesListSchema,
      z.any().meta({ description: 'The access control rules.' }),
    )
    .exactOptional(),
})

export type ListAccessControlRulesResponseSchema = z.infer<
  typeof ListAccessControlRulesResponseSchema
>

export const ListAccessControlRulesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier for the organization.' }),
  ),
})

export type ListAccessControlRulesRequestSchema = z.infer<
  typeof ListAccessControlRulesRequestSchema
>

export const AliasesSchema = z.array(EmailAddressSchema)

export type AliasesSchema = z.infer<typeof AliasesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\S\s]*|[a-zA-Z0-9\/+=]{1,1024}/)
  .min(1)
  .max(1024)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListAliasesResponseSchema = z.object({
  Aliases: z
    .intersection(AliasesSchema, z.any().meta({ description: "The entity's paginated aliases." }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListAliasesResponseSchema = z.infer<typeof ListAliasesResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListAliasesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the entity exists.' }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the entity for which to list the aliases.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListAliasesRequestSchema = z.infer<typeof ListAliasesRequestSchema>

export const AvailabilityProviderTypeSchema = z.enum(['EWS', 'LAMBDA'])

export type AvailabilityProviderTypeSchema = z.infer<typeof AvailabilityProviderTypeSchema>

export const RedactedEwsAvailabilityProviderSchema = z
  .object({
    EwsEndpoint: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The endpoint of the remote EWS server.' }),
      )
      .exactOptional(),
    EwsUsername: z
      .intersection(
        ExternalUserNameSchema,
        z.any().meta({ description: 'The username used to authenticate the remote EWS server.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
  })

export type RedactedEwsAvailabilityProviderSchema = z.infer<
  typeof RedactedEwsAvailabilityProviderSchema
>

export const AvailabilityConfigurationSchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'Displays the domain to which the provider applies.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        AvailabilityProviderTypeSchema,
        z.any().meta({ description: 'Displays the provider type that applies to this domain.' }),
      )
      .exactOptional(),
    EwsProvider: z
      .intersection(
        RedactedEwsAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
          }),
      )
      .exactOptional(),
    LambdaProvider: z
      .intersection(
        LambdaAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time at which the availability configuration was created.',
          }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time at which the availability configuration was last modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
  })

export type AvailabilityConfigurationSchema = z.infer<typeof AvailabilityConfigurationSchema>

export const AvailabilityConfigurationListSchema = z.array(AvailabilityConfigurationSchema)

export type AvailabilityConfigurationListSchema = z.infer<
  typeof AvailabilityConfigurationListSchema
>

export const ListAvailabilityConfigurationsResponseSchema = z.object({
  AvailabilityConfigurations: z
    .intersection(
      AvailabilityConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
        }),
    )
    .exactOptional(),
})

export type ListAvailabilityConfigurationsResponseSchema = z.infer<
  typeof ListAvailabilityConfigurationsResponseSchema
>

export const ListAvailabilityConfigurationsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
    )
    .exactOptional(),
})

export type ListAvailabilityConfigurationsRequestSchema = z.infer<
  typeof ListAvailabilityConfigurationsRequestSchema
>

export const MemberTypeSchema = z.enum(['GROUP', 'USER'])

export type MemberTypeSchema = z.infer<typeof MemberTypeSchema>

export const MemberSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the member.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the member.' }))
      .exactOptional(),
    Type: z
      .intersection(
        MemberTypeSchema,
        z.any().meta({ description: 'A member can be a user or group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the member, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the member was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the member was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of a user or group.' })

export type MemberSchema = z.infer<typeof MemberSchema>

export const MembersSchema = z.array(MemberSchema)

export type MembersSchema = z.infer<typeof MembersSchema>

export const ListGroupMembersResponseSchema = z.object({
  Members: z
    .intersection(
      MembersSchema,
      z.any().meta({ description: 'The members associated to the group.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
})

export type ListGroupMembersResponseSchema = z.infer<typeof ListGroupMembersResponseSchema>

export const ListGroupMembersRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the group exists.' }),
  ),
  GroupId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the group to which the members (users or groups) are associated.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListGroupMembersRequestSchema = z.infer<typeof ListGroupMembersRequestSchema>

export const GroupSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the group.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the group, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the group was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the group was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an WorkMail group.' })

export type GroupSchema = z.infer<typeof GroupSchema>

export const GroupsSchema = z.array(GroupSchema)

export type GroupsSchema = z.infer<typeof GroupsSchema>

export const ListGroupsResponseSchema = z.object({
  Groups: z
    .intersection(
      GroupsSchema,
      z.any().meta({ description: 'The overview of groups for an organization.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsResponseSchema = z.infer<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the groups exist.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListGroupsRequestSchema = z.infer<typeof ListGroupsRequestSchema>

export const ImpersonationRoleSchema = z
  .object({
    ImpersonationRoleId: z
      .intersection(
        ImpersonationRoleIdSchema,
        z.any().meta({ description: 'The identifier of the impersonation role.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ImpersonationRoleNameSchema,
        z.any().meta({ description: 'The impersonation role name.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ImpersonationRoleTypeSchema,
        z.any().meta({ description: 'The impersonation role type.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An impersonation role for the given WorkMail organization.' })

export type ImpersonationRoleSchema = z.infer<typeof ImpersonationRoleSchema>

export const ImpersonationRoleListSchema = z.array(ImpersonationRoleSchema).min(0).max(20)

export type ImpersonationRoleListSchema = z.infer<typeof ImpersonationRoleListSchema>

export const ListImpersonationRolesResponseSchema = z.object({
  Roles: z
    .intersection(
      ImpersonationRoleListSchema,
      z
        .any()
        .meta({
          description: 'The list of impersonation roles under the given WorkMail organization.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
        }),
    )
    .exactOptional(),
})

export type ListImpersonationRolesResponseSchema = z.infer<
  typeof ListImpersonationRolesResponseSchema
>

export const ListImpersonationRolesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization to which the listed impersonation roles belong.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token used to retrieve the next page of results. The first call doesn't require a token.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results returned in a single call.' }),
    )
    .exactOptional(),
})

export type ListImpersonationRolesRequestSchema = z.infer<
  typeof ListImpersonationRolesRequestSchema
>

export const MailDomainSummarySchema = z
  .object({
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The domain name.' }))
      .exactOptional(),
    DefaultDomain: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the domain is default or not.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data for a given domain.' })

export type MailDomainSummarySchema = z.infer<typeof MailDomainSummarySchema>

export const MailDomainsSchema = z.array(MailDomainSummarySchema)

export type MailDomainsSchema = z.infer<typeof MailDomainsSchema>

export const ListMailDomainsResponseSchema = z.object({
  MailDomains: z
    .intersection(
      MailDomainsSchema,
      z
        .any()
        .meta({
          description:
            "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListMailDomainsResponseSchema = z.infer<typeof ListMailDomainsResponseSchema>

export const ListMailDomainsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
    )
    .exactOptional(),
})

export type ListMailDomainsRequestSchema = z.infer<typeof ListMailDomainsRequestSchema>

export const MailboxExportJobSchema = z
  .object({
    JobId: z
      .intersection(
        MailboxExportJobIdSchema,
        z.any().meta({ description: 'The identifier of the mailbox export job.' }),
      )
      .exactOptional(),
    EntityId: z
      .intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the user or resource associated with the mailbox.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The mailbox export job description.' }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    S3Path: z
      .intersection(
        S3ObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'The path to the S3 bucket and file that the mailbox export job exports to.',
          }),
      )
      .exactOptional(),
    EstimatedProgress: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The estimated progress of the mailbox export job, in percentage points.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MailboxExportJobStateSchema,
        z.any().meta({ description: 'The state of the mailbox export job.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job start timestamp.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job end timestamp.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
  })

export type MailboxExportJobSchema = z.infer<typeof MailboxExportJobSchema>

export const JobsSchema = z.array(MailboxExportJobSchema)

export type JobsSchema = z.infer<typeof JobsSchema>

export const ListMailboxExportJobsResponseSchema = z.object({
  Jobs: z
    .intersection(JobsSchema, z.any().meta({ description: 'The mailbox export job details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListMailboxExportJobsResponseSchema = z.infer<
  typeof ListMailboxExportJobsResponseSchema
>

export const ListMailboxExportJobsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListMailboxExportJobsRequestSchema = z.infer<typeof ListMailboxExportJobsRequestSchema>

export const PermissionTypeSchema = z.enum(['FULL_ACCESS', 'SEND_AS', 'SEND_ON_BEHALF'])

export type PermissionTypeSchema = z.infer<typeof PermissionTypeSchema>

export const PermissionValuesSchema = z.array(PermissionTypeSchema)

export type PermissionValuesSchema = z.infer<typeof PermissionValuesSchema>

export const PermissionSchema = z
  .object({
    GranteeId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the user, group, or resource to which the permissions are granted.',
        }),
    ),
    GranteeType: z.intersection(
      MemberTypeSchema,
      z
        .any()
        .meta({ description: 'The type of user, group, or resource referred to in GranteeId.' }),
    ),
    PermissionValues: z.intersection(
      PermissionValuesSchema,
      z
        .any()
        .meta({
          description:
            'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
        }),
    ),
  })
  .meta({
    description:
      'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
  })

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const PermissionsSchema = z.array(PermissionSchema)

export type PermissionsSchema = z.infer<typeof PermissionsSchema>

export const ListMailboxPermissionsResponseSchema = z.object({
  Permissions: z
    .intersection(
      PermissionsSchema,
      z
        .any()
        .meta({ description: 'One page of the user, group, or resource mailbox permissions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListMailboxPermissionsResponseSchema = z.infer<
  typeof ListMailboxPermissionsResponseSchema
>

export const ListMailboxPermissionsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the organization under which the user, group, or resource exists.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the user, group, or resource for which to list mailbox permissions.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListMailboxPermissionsRequestSchema = z.infer<
  typeof ListMailboxPermissionsRequestSchema
>

export const MobileDeviceAccessOverrideSchema = z
  .object({
    UserId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The WorkMail user to which the access override applies.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The device to which the override applies.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'A description of the override.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the override was first created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the override was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The override object.' })

export type MobileDeviceAccessOverrideSchema = z.infer<typeof MobileDeviceAccessOverrideSchema>

export const MobileDeviceAccessOverridesListSchema = z.array(MobileDeviceAccessOverrideSchema)

export type MobileDeviceAccessOverridesListSchema = z.infer<
  typeof MobileDeviceAccessOverridesListSchema
>

export const ListMobileDeviceAccessOverridesResponseSchema = z.object({
  Overrides: z
    .intersection(
      MobileDeviceAccessOverridesListSchema,
      z
        .any()
        .meta({
          description:
            'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListMobileDeviceAccessOverridesResponseSchema = z.infer<
  typeof ListMobileDeviceAccessOverridesResponseSchema
>

export const ListMobileDeviceAccessOverridesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The WorkMail organization under which to list mobile device access overrides.',
      }),
  ),
  UserId: z
    .intersection(
      EntityIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DeviceId: z
    .intersection(
      DeviceIdSchema,
      z.any().meta({ description: 'The mobile device to which the access override applies.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListMobileDeviceAccessOverridesRequestSchema = z.infer<
  typeof ListMobileDeviceAccessOverridesRequestSchema
>

export const MobileDeviceAccessRuleSchema = z
  .object({
    MobileDeviceAccessRuleId: z
      .intersection(
        MobileDeviceAccessRuleIdSchema,
        z.any().meta({ description: 'The ID assigned to a mobile access rule.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MobileDeviceAccessRuleNameSchema,
        z.any().meta({ description: 'The name of a mobile access rule.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'The description of a mobile access rule.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description:
              'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    DeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z.any().meta({ description: 'Device types that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Device types that a rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z.any().meta({ description: 'Device models that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z
          .any()
          .meta({
            description:
              'Device models that a rule <b>will not</b> match. All other device models will match.',
          }),
      )
      .exactOptional(),
    DeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z.any().meta({ description: 'Device operating systems that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z.any().meta({ description: 'Device user agents that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z
          .any()
          .meta({
            description:
              'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which an access rule was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which an access rule was modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A rule that controls access to mobile devices for an WorkMail group.' })

export type MobileDeviceAccessRuleSchema = z.infer<typeof MobileDeviceAccessRuleSchema>

export const MobileDeviceAccessRulesListSchema = z
  .array(MobileDeviceAccessRuleSchema)
  .min(0)
  .max(10)

export type MobileDeviceAccessRulesListSchema = z.infer<typeof MobileDeviceAccessRulesListSchema>

export const ListMobileDeviceAccessRulesResponseSchema = z.object({
  Rules: z
    .intersection(
      MobileDeviceAccessRulesListSchema,
      z
        .any()
        .meta({
          description:
            'The list of mobile device access rules that exist under the specified WorkMail organization.',
        }),
    )
    .exactOptional(),
})

export type ListMobileDeviceAccessRulesResponseSchema = z.infer<
  typeof ListMobileDeviceAccessRulesResponseSchema
>

export const ListMobileDeviceAccessRulesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The WorkMail organization for which to list the rules.' }),
  ),
})

export type ListMobileDeviceAccessRulesRequestSchema = z.infer<
  typeof ListMobileDeviceAccessRulesRequestSchema
>

export const OrganizationSummarySchema = z
  .object({
    OrganizationId: z
      .intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The identifier associated with the organization.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        OrganizationNameSchema,
        z.any().meta({ description: 'The alias associated with the organization.' }),
      )
      .exactOptional(),
    DefaultMailDomain: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The default email domain associated with the organization.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The state associated with the organization.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an organization.' })

export type OrganizationSummarySchema = z.infer<typeof OrganizationSummarySchema>

export const OrganizationSummariesSchema = z.array(OrganizationSummarySchema)

export type OrganizationSummariesSchema = z.infer<typeof OrganizationSummariesSchema>

export const ListOrganizationsResponseSchema = z.object({
  OrganizationSummaries: z
    .intersection(
      OrganizationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The overview of owned organizations presented as a list of organization summaries.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListOrganizationsResponseSchema = z.infer<typeof ListOrganizationsResponseSchema>

export const ListOrganizationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListOrganizationsRequestSchema = z.infer<typeof ListOrganizationsRequestSchema>

export const DelegateSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The identifier for the user or group associated as the resource's delegate.",
        }),
    ),
    Type: z.intersection(
      MemberTypeSchema,
      z.any().meta({ description: 'The type of the delegate: user or group.' }),
    ),
  })
  .meta({
    description:
      'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
  })

export type DelegateSchema = z.infer<typeof DelegateSchema>

export const ResourceDelegatesSchema = z.array(DelegateSchema)

export type ResourceDelegatesSchema = z.infer<typeof ResourceDelegatesSchema>

export const ListResourceDelegatesResponseSchema = z.object({
  Delegates: z
    .intersection(
      ResourceDelegatesSchema,
      z.any().meta({ description: "One page of the resource's delegates." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
        }),
    )
    .exactOptional(),
})

export type ListResourceDelegatesResponseSchema = z.infer<
  typeof ListResourceDelegatesResponseSchema
>

export const ListResourceDelegatesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the organization that contains the resource for which delegates are listed.',
      }),
  ),
  ResourceId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the resource whose delegates are listed.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to paginate through the delegates associated with a resource.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of maximum results in a page.' }),
    )
    .exactOptional(),
})

export type ListResourceDelegatesRequestSchema = z.infer<typeof ListResourceDelegatesRequestSchema>

export const ResourceSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the resource.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the resource.' }))
      .exactOptional(),
    Name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the resource.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the resource: equipment or room.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the resource, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the resource was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the resource was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of a resource.' })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z.array(ResourceSchema)

export type ResourcesSchema = z.infer<typeof ResourcesSchema>

export const ListResourcesResponseSchema = z.object({
  Resources: z
    .intersection(
      ResourcesSchema,
      z.any().meta({ description: "One page of the organization's resource representation." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
        }),
    )
    .exactOptional(),
})

export type ListResourcesResponseSchema = z.infer<typeof ListResourcesResponseSchema>

export const ListResourcesRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the organization under which the resources exist.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListResourcesRequestSchema = z.infer<typeof ListResourcesRequestSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({ description: 'Describes a tag applied to a resource.' })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50)

export type TagListSchema = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tag key-value pairs.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const UserSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the user.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the user.' }))
      .exactOptional(),
    Name: z
      .intersection(UserNameSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The display name of the user.' }))
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the user, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    UserRole: z
      .intersection(UserRoleSchema, z.any().meta({ description: 'The role of the user.' }))
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date indicating when the user was enabled for WorkMail use.' }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the user was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an WorkMail user.' })

export type UserSchema = z.infer<typeof UserSchema>

export const UsersSchema = z.array(UserSchema)

export type UsersSchema = z.infer<typeof UsersSchema>

export const ListUsersResponseSchema = z.object({
  Users: z
    .intersection(
      UsersSchema,
      z.any().meta({ description: 'The overview of users for an organization.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListUsersResponseSchema = z.infer<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The identifier for the organization under which the users exist.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
    )
    .exactOptional(),
})

export type ListUsersRequestSchema = z.infer<typeof ListUsersRequestSchema>

export const PutAccessControlRuleResponseSchema = z.object({})

export type PutAccessControlRuleResponseSchema = z.infer<typeof PutAccessControlRuleResponseSchema>

export const PutAccessControlRuleRequestSchema = z.object({
  Name: z.intersection(
    AccessControlRuleNameSchema,
    z.any().meta({ description: 'The rule name.' }),
  ),
  Effect: z.intersection(
    AccessControlRuleEffectSchema,
    z.any().meta({ description: 'The rule effect.' }),
  ),
  Description: z.intersection(
    AccessControlRuleDescriptionSchema,
    z.any().meta({ description: 'The rule description.' }),
  ),
  IpRanges: z
    .intersection(
      IpRangeListSchema,
      z.any().meta({ description: 'IPv4 CIDR ranges to include in the rule.' }),
    )
    .exactOptional(),
  NotIpRanges: z
    .intersection(
      IpRangeListSchema,
      z.any().meta({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
    )
    .exactOptional(),
  Actions: z
    .intersection(
      ActionsListSchema,
      z
        .any()
        .meta({
          description:
            'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
    )
    .exactOptional(),
  NotActions: z
    .intersection(
      ActionsListSchema,
      z
        .any()
        .meta({
          description:
            'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
    )
    .exactOptional(),
  UserIds: z
    .intersection(
      UserIdListSchema,
      z.any().meta({ description: 'User IDs to include in the rule.' }),
    )
    .exactOptional(),
  NotUserIds: z
    .intersection(
      UserIdListSchema,
      z.any().meta({ description: 'User IDs to exclude from the rule.' }),
    )
    .exactOptional(),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier of the organization.' }),
  ),
  ImpersonationRoleIds: z
    .intersection(
      ImpersonationRoleIdListSchema,
      z.any().meta({ description: 'Impersonation role IDs to include in the rule.' }),
    )
    .exactOptional(),
  NotImpersonationRoleIds: z
    .intersection(
      ImpersonationRoleIdListSchema,
      z.any().meta({ description: 'Impersonation role IDs to exclude from the rule.' }),
    )
    .exactOptional(),
})

export type PutAccessControlRuleRequestSchema = z.infer<typeof PutAccessControlRuleRequestSchema>

export const PutEmailMonitoringConfigurationResponseSchema = z.object({})

export type PutEmailMonitoringConfigurationResponseSchema = z.infer<
  typeof PutEmailMonitoringConfigurationResponseSchema
>

export const PutEmailMonitoringConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the organization for which the email monitoring configuration is set.',
      }),
  ),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
      }),
  ),
  LogGroupArn: z.intersection(
    LogGroupArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
      }),
  ),
})

export type PutEmailMonitoringConfigurationRequestSchema = z.infer<
  typeof PutEmailMonitoringConfigurationRequestSchema
>

export const PutInboundDmarcSettingsResponseSchema = z.object({})

export type PutInboundDmarcSettingsResponseSchema = z.infer<
  typeof PutInboundDmarcSettingsResponseSchema
>

export const BooleanObjectSchema = z.boolean()

export type BooleanObjectSchema = z.infer<typeof BooleanObjectSchema>

export const PutInboundDmarcSettingsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the organization that you are applying the DMARC policy to.',
      }),
  ),
  Enforced: z.intersection(
    BooleanObjectSchema,
    z.any().meta({ description: "Enforces or suspends a policy after it's applied." }),
  ),
})

export type PutInboundDmarcSettingsRequestSchema = z.infer<
  typeof PutInboundDmarcSettingsRequestSchema
>

export const PutMailboxPermissionsResponseSchema = z.object({})

export type PutMailboxPermissionsResponseSchema = z.infer<
  typeof PutMailboxPermissionsResponseSchema
>

export const PutMailboxPermissionsRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the organization under which the user, group, or resource exists.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the user, group, or resource for which to update mailbox permissions.',
      }),
  ),
  GranteeId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the user, group, or resource to which to grant the permissions.',
      }),
  ),
  PermissionValues: z.intersection(
    PermissionValuesSchema,
    z
      .any()
      .meta({
        description:
          'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
      }),
  ),
})

export type PutMailboxPermissionsRequestSchema = z.infer<typeof PutMailboxPermissionsRequestSchema>

export const PutMobileDeviceAccessOverrideResponseSchema = z.object({})

export type PutMobileDeviceAccessOverrideResponseSchema = z.infer<
  typeof PutMobileDeviceAccessOverrideResponseSchema
>

export const PutMobileDeviceAccessOverrideRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'Identifies the WorkMail organization for which you create the override.',
      }),
  ),
  UserId: z.intersection(
    EntityIdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
  ),
  DeviceId: z.intersection(
    DeviceIdSchema,
    z
      .any()
      .meta({
        description:
          'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
      }),
  ),
  Effect: z.intersection(
    MobileDeviceAccessRuleEffectSchema,
    z
      .any()
      .meta({
        description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
      }),
  ),
  Description: z
    .intersection(
      MobileDeviceAccessRuleDescriptionSchema,
      z.any().meta({ description: 'A description of the override.' }),
    )
    .exactOptional(),
})

export type PutMobileDeviceAccessOverrideRequestSchema = z.infer<
  typeof PutMobileDeviceAccessOverrideRequestSchema
>

export const PutRetentionPolicyResponseSchema = z.object({})

export type PutRetentionPolicyResponseSchema = z.infer<typeof PutRetentionPolicyResponseSchema>

export const PolicyDescriptionSchema = z
  .string()
  .regex(/[\w\d\s\S\-!?=,.;:'_]+/)
  .max(256)

export type PolicyDescriptionSchema = z.infer<typeof PolicyDescriptionSchema>

export const PutRetentionPolicyRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The organization ID.' }),
  ),
  Id: z
    .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy ID.' }))
    .exactOptional(),
  Name: z.intersection(
    ShortStringSchema,
    z.any().meta({ description: 'The retention policy name.' }),
  ),
  Description: z
    .intersection(
      PolicyDescriptionSchema,
      z.any().meta({ description: 'The retention policy description.' }),
    )
    .exactOptional(),
  FolderConfigurations: z.intersection(
    FolderConfigurationsSchema,
    z.any().meta({ description: 'The retention policy folder configurations.' }),
  ),
})

export type PutRetentionPolicyRequestSchema = z.infer<typeof PutRetentionPolicyRequestSchema>

export const RegisterMailDomainResponseSchema = z.object({})

export type RegisterMailDomainResponseSchema = z.infer<typeof RegisterMailDomainResponseSchema>

export const RegisterMailDomainRequestSchema = z.object({
  ClientToken: z
    .intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'Idempotency token used when retrying requests.' }),
    )
    .exactOptional(),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: "The WorkMail organization under which you're creating the domain." }),
  ),
  DomainName: z.intersection(
    WorkMailDomainNameSchema,
    z.any().meta({ description: 'The name of the mail domain to create in WorkMail and SES.' }),
  ),
})

export type RegisterMailDomainRequestSchema = z.infer<typeof RegisterMailDomainRequestSchema>

export const RegisterToWorkMailResponseSchema = z.object({})

export type RegisterToWorkMailResponseSchema = z.infer<typeof RegisterToWorkMailResponseSchema>

export const RegisterToWorkMailRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the organization under which the user, group, or resource exists.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier for the user, group, or resource to be updated.' }),
  ),
  Email: z.intersection(
    EmailAddressSchema,
    z.any().meta({ description: 'The email for the user, group, or resource to be updated.' }),
  ),
})

export type RegisterToWorkMailRequestSchema = z.infer<typeof RegisterToWorkMailRequestSchema>

export const EntityAlreadyRegisteredExceptionSchema = z.any()

export type EntityAlreadyRegisteredExceptionSchema = z.infer<
  typeof EntityAlreadyRegisteredExceptionSchema
>

export const ResetPasswordResponseSchema = z.object({})

export type ResetPasswordResponseSchema = z.infer<typeof ResetPasswordResponseSchema>

export const ResetPasswordRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the organization that contains the user for which the password is reset.',
      }),
  ),
  UserId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The identifier of the user for whom the password is reset.' }),
  ),
  Password: z.intersection(
    PasswordSchema,
    z.any().meta({ description: 'The new password for the user.' }),
  ),
})

export type ResetPasswordRequestSchema = z.infer<typeof ResetPasswordRequestSchema>

export const StartMailboxExportJobResponseSchema = z.object({
  JobId: z
    .intersection(MailboxExportJobIdSchema, z.any().meta({ description: 'The job ID.' }))
    .exactOptional(),
})

export type StartMailboxExportJobResponseSchema = z.infer<
  typeof StartMailboxExportJobResponseSchema
>

export const StartMailboxExportJobRequestSchema = z.object({
  ClientToken: z.intersection(
    IdempotencyClientTokenSchema,
    z.any().meta({ description: 'The idempotency token for the client request.' }),
  ),
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The identifier associated with the organization.' }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({ description: 'The identifier of the user or resource associated with the mailbox.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The mailbox export job description.' }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
      }),
  ),
  KmsKeyArn: z.intersection(
    KmsKeyArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
      }),
  ),
  S3BucketName: z.intersection(
    S3BucketNameSchema,
    z.any().meta({ description: 'The name of the S3 bucket.' }),
  ),
  S3Prefix: z.intersection(
    S3ObjectKeySchema,
    z.any().meta({ description: 'The S3 bucket prefix.' }),
  ),
})

export type StartMailboxExportJobRequestSchema = z.infer<typeof StartMailboxExportJobRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tag key-value pairs.' })),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const TestAvailabilityConfigurationResponseSchema = z.object({
  TestPassed: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Boolean indicating whether the test passed or failed.' }),
    )
    .exactOptional(),
  FailureReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'String containing the reason for a failed test if <code>TestPassed</code> is false.',
        }),
    )
    .exactOptional(),
})

export type TestAvailabilityConfigurationResponseSchema = z.infer<
  typeof TestAvailabilityConfigurationResponseSchema
>

export const TestAvailabilityConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization where the availability provider will be tested.',
      }),
  ),
  DomainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
        }),
    )
    .exactOptional(),
  EwsProvider: EwsAvailabilityProviderSchema.exactOptional(),
  LambdaProvider: LambdaAvailabilityProviderSchema.exactOptional(),
})

export type TestAvailabilityConfigurationRequestSchema = z.infer<
  typeof TestAvailabilityConfigurationRequestSchema
>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAvailabilityConfigurationResponseSchema = z.object({})

export type UpdateAvailabilityConfigurationResponseSchema = z.infer<
  typeof UpdateAvailabilityConfigurationResponseSchema
>

export const UpdateAvailabilityConfigurationRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The domain to which the provider applies the availability configuration.',
      }),
  ),
  EwsProvider: z
    .intersection(
      EwsAvailabilityProviderSchema,
      z
        .any()
        .meta({
          description:
            'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        }),
    )
    .exactOptional(),
  LambdaProvider: z
    .intersection(
      LambdaAvailabilityProviderSchema,
      z
        .any()
        .meta({
          description:
            'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        }),
    )
    .exactOptional(),
})

export type UpdateAvailabilityConfigurationRequestSchema = z.infer<
  typeof UpdateAvailabilityConfigurationRequestSchema
>

export const UpdateDefaultMailDomainResponseSchema = z.object({})

export type UpdateDefaultMailDomainResponseSchema = z.infer<
  typeof UpdateDefaultMailDomainResponseSchema
>

export const UpdateDefaultMailDomainRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
  ),
  DomainName: z.intersection(
    WorkMailDomainNameSchema,
    z.any().meta({ description: 'The domain name that will become the default domain.' }),
  ),
})

export type UpdateDefaultMailDomainRequestSchema = z.infer<
  typeof UpdateDefaultMailDomainRequestSchema
>

export const UpdateImpersonationRoleResponseSchema = z.object({})

export type UpdateImpersonationRoleResponseSchema = z.infer<
  typeof UpdateImpersonationRoleResponseSchema
>

export const UpdateImpersonationRoleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The WorkMail organization that contains the impersonation role to update.',
      }),
  ),
  ImpersonationRoleId: z.intersection(
    ImpersonationRoleIdSchema,
    z.any().meta({ description: 'The ID of the impersonation role to update.' }),
  ),
  Name: z.intersection(
    ImpersonationRoleNameSchema,
    z.any().meta({ description: 'The updated impersonation role name.' }),
  ),
  Type: z.intersection(
    ImpersonationRoleTypeSchema,
    z.any().meta({ description: 'The updated impersonation role type.' }),
  ),
  Description: z
    .intersection(
      ImpersonationRoleDescriptionSchema,
      z.any().meta({ description: 'The updated impersonation role description.' }),
    )
    .exactOptional(),
  Rules: z.intersection(
    ImpersonationRuleListSchema,
    z.any().meta({ description: 'The updated list of rules.' }),
  ),
})

export type UpdateImpersonationRoleRequestSchema = z.infer<
  typeof UpdateImpersonationRoleRequestSchema
>

export const UpdateMailboxQuotaResponseSchema = z.object({})

export type UpdateMailboxQuotaResponseSchema = z.infer<typeof UpdateMailboxQuotaResponseSchema>

export const UpdateMailboxQuotaRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the organization that contains the user for whom to update the mailbox quota.',
      }),
  ),
  UserId: z.intersection(
    WorkMailIdentifierSchema,
    z
      .any()
      .meta({ description: 'The identifer for the user for whom to update the mailbox quota.' }),
  ),
  MailboxQuota: z.intersection(
    MailboxQuotaSchema,
    z.any().meta({ description: 'The updated mailbox quota, in MB, for the specified user.' }),
  ),
})

export type UpdateMailboxQuotaRequestSchema = z.infer<typeof UpdateMailboxQuotaRequestSchema>

export const UpdateMobileDeviceAccessRuleResponseSchema = z.object({})

export type UpdateMobileDeviceAccessRuleResponseSchema = z.infer<
  typeof UpdateMobileDeviceAccessRuleResponseSchema
>

export const UpdateMobileDeviceAccessRuleRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({ description: 'The WorkMail organization under which the rule will be updated.' }),
  ),
  MobileDeviceAccessRuleId: z.intersection(
    MobileDeviceAccessRuleIdSchema,
    z.any().meta({ description: 'The identifier of the rule to be updated.' }),
  ),
  Name: z.intersection(
    MobileDeviceAccessRuleNameSchema,
    z.any().meta({ description: 'The updated rule name.' }),
  ),
  Description: z
    .intersection(
      MobileDeviceAccessRuleDescriptionSchema,
      z.any().meta({ description: 'The updated rule description.' }),
    )
    .exactOptional(),
  Effect: z.intersection(
    MobileDeviceAccessRuleEffectSchema,
    z
      .any()
      .meta({
        description:
          'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      }),
  ),
  DeviceTypes: z
    .intersection(
      DeviceTypeListSchema,
      z.any().meta({ description: 'Device types that the updated rule will match.' }),
    )
    .exactOptional(),
  NotDeviceTypes: z
    .intersection(
      DeviceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'Device types that the updated rule <b>will not</b> match. All other device types will match.',
        }),
    )
    .exactOptional(),
  DeviceModels: z
    .intersection(
      DeviceModelListSchema,
      z.any().meta({ description: 'Device models that the updated rule will match.' }),
    )
    .exactOptional(),
  NotDeviceModels: z
    .intersection(
      DeviceModelListSchema,
      z
        .any()
        .meta({
          description:
            'Device models that the updated rule <b>will not</b> match. All other device models will match.',
        }),
    )
    .exactOptional(),
  DeviceOperatingSystems: z
    .intersection(
      DeviceOperatingSystemListSchema,
      z.any().meta({ description: 'Device operating systems that the updated rule will match.' }),
    )
    .exactOptional(),
  NotDeviceOperatingSystems: z
    .intersection(
      DeviceOperatingSystemListSchema,
      z
        .any()
        .meta({
          description:
            'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
        }),
    )
    .exactOptional(),
  DeviceUserAgents: z
    .intersection(
      DeviceUserAgentListSchema,
      z.any().meta({ description: 'User agents that the updated rule will match.' }),
    )
    .exactOptional(),
  NotDeviceUserAgents: z
    .intersection(
      DeviceUserAgentListSchema,
      z
        .any()
        .meta({
          description:
            'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
        }),
    )
    .exactOptional(),
})

export type UpdateMobileDeviceAccessRuleRequestSchema = z.infer<
  typeof UpdateMobileDeviceAccessRuleRequestSchema
>

export const UpdatePrimaryEmailAddressResponseSchema = z.object({})

export type UpdatePrimaryEmailAddressResponseSchema = z.infer<
  typeof UpdatePrimaryEmailAddressResponseSchema
>

export const UpdatePrimaryEmailAddressRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description: 'The organization that contains the user, group, or resource to update.',
      }),
  ),
  EntityId: z.intersection(
    WorkMailIdentifierSchema,
    z.any().meta({ description: 'The user, group, or resource to update.' }),
  ),
  Email: z.intersection(
    EmailAddressSchema,
    z.any().meta({ description: 'The value of the email to be updated as primary.' }),
  ),
})

export type UpdatePrimaryEmailAddressRequestSchema = z.infer<
  typeof UpdatePrimaryEmailAddressRequestSchema
>

export const UpdateResourceResponseSchema = z.object({})

export type UpdateResourceResponseSchema = z.infer<typeof UpdateResourceResponseSchema>

export const UpdateResourceRequestSchema = z.object({
  OrganizationId: z.intersection(
    OrganizationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier associated with the organization for which the resource is updated.',
      }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The identifier of the resource to be updated.' }),
  ),
  Name: z
    .intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the resource to be updated.' }),
    )
    .exactOptional(),
  BookingOptions: z
    .intersection(
      BookingOptionsSchema,
      z.any().meta({ description: "The resource's booking options to be updated." }),
    )
    .exactOptional(),
})

export type UpdateResourceRequestSchema = z.infer<typeof UpdateResourceRequestSchema>

export const InvalidConfigurationExceptionSchema = z.any()

export type InvalidConfigurationExceptionSchema = z.infer<
  typeof InvalidConfigurationExceptionSchema
>
