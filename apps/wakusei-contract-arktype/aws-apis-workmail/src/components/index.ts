import { type } from 'arktype'

export const AssociateDelegateToResourceResponseSchema = type({})

export type AssociateDelegateToResourceResponseSchema =
  typeof AssociateDelegateToResourceResponseSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/^m-[0-9a-f]{32}$/)
  .narrow((data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'))

export type OrganizationIdSchema = typeof OrganizationIdSchema.infer

export const ResourceIdSchema = type('string')
  .and(/^r-[0-9a-f]{32}$/)
  .narrow((data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'))

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const WorkMailIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WorkMailIdentifierSchema = typeof WorkMailIdentifierSchema.infer

export const AssociateDelegateToResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the resource exists.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The resource for which members (users or groups) are associated.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to associate to the resource.'),
  ),
})

export type AssociateDelegateToResourceRequestSchema =
  typeof AssociateDelegateToResourceRequestSchema.infer

export const EntityNotFoundExceptionSchema = type('unknown')

export type EntityNotFoundExceptionSchema = typeof EntityNotFoundExceptionSchema.infer

export const EntityStateExceptionSchema = type('unknown')

export type EntityStateExceptionSchema = typeof EntityStateExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const OrganizationNotFoundExceptionSchema = type('unknown')

export type OrganizationNotFoundExceptionSchema = typeof OrganizationNotFoundExceptionSchema.infer

export const OrganizationStateExceptionSchema = type('unknown')

export type OrganizationStateExceptionSchema = typeof OrganizationStateExceptionSchema.infer

export const AssociateMemberToGroupResponseSchema = type({})

export type AssociateMemberToGroupResponseSchema = typeof AssociateMemberToGroupResponseSchema.infer

export const AssociateMemberToGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The group to which the member (user or group) is associated.'),
  ),
  MemberId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to associate to the group.'),
  ),
})

export type AssociateMemberToGroupRequestSchema = typeof AssociateMemberToGroupRequestSchema.infer

export const DirectoryServiceAuthenticationFailedExceptionSchema = type('unknown')

export type DirectoryServiceAuthenticationFailedExceptionSchema =
  typeof DirectoryServiceAuthenticationFailedExceptionSchema.infer

export const DirectoryUnavailableExceptionSchema = type('unknown')

export type DirectoryUnavailableExceptionSchema = typeof DirectoryUnavailableExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationExceptionSchema = typeof UnsupportedOperationExceptionSchema.infer

export const ImpersonationTokenSchema = type('string')
  .and(/[\x21-\x7e]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationTokenSchema = typeof ImpersonationTokenSchema.infer

export const ExpiresInSchema = type('number.integer')

export type ExpiresInSchema = typeof ExpiresInSchema.infer

export const AssumeImpersonationRoleResponseSchema = type({
  'Token?': type(ImpersonationTokenSchema).and(
    type('unknown').describe('The authentication token for the impersonation role.'),
  ),
  'ExpiresIn?': type(ExpiresInSchema).and(
    type('unknown').describe("The authentication token's validity, in seconds."),
  ),
})

export type AssumeImpersonationRoleResponseSchema =
  typeof AssumeImpersonationRoleResponseSchema.infer

export const ImpersonationRoleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRoleIdSchema = typeof ImpersonationRoleIdSchema.infer

export const AssumeImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization under which the impersonation role will be assumed.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to assume.'),
  ),
})

export type AssumeImpersonationRoleRequestSchema = typeof AssumeImpersonationRoleRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const CancelMailboxExportJobResponseSchema = type({})

export type CancelMailboxExportJobResponseSchema = typeof CancelMailboxExportJobResponseSchema.infer

export const IdempotencyClientTokenSchema = type('string')
  .and(/[\x21-\x7e]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdempotencyClientTokenSchema = typeof IdempotencyClientTokenSchema.infer

export const MailboxExportJobIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type MailboxExportJobIdSchema = typeof MailboxExportJobIdSchema.infer

export const CancelMailboxExportJobRequestSchema = type({
  ClientToken: type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  JobId: type(MailboxExportJobIdSchema).and(type('unknown').describe('The job ID.')),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type CancelMailboxExportJobRequestSchema = typeof CancelMailboxExportJobRequestSchema.infer

export const CreateAliasResponseSchema = type({})

export type CreateAliasResponseSchema = typeof CreateAliasResponseSchema.infer

export const EmailAddressSchema = type('string')
  .and(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type EmailAddressSchema = typeof EmailAddressSchema.infer

export const CreateAliasRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the member (user or group) exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to which this alias is added.'),
  ),
  Alias: type(EmailAddressSchema).and(
    type('unknown').describe('The alias to add to the member set.'),
  ),
})

export type CreateAliasRequestSchema = typeof CreateAliasRequestSchema.infer

export const EmailAddressInUseExceptionSchema = type('unknown')

export type EmailAddressInUseExceptionSchema = typeof EmailAddressInUseExceptionSchema.infer

export const MailDomainNotFoundExceptionSchema = type('unknown')

export type MailDomainNotFoundExceptionSchema = typeof MailDomainNotFoundExceptionSchema.infer

export const MailDomainStateExceptionSchema = type('unknown')

export type MailDomainStateExceptionSchema = typeof MailDomainStateExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const CreateAvailabilityConfigurationResponseSchema = type({})

export type CreateAvailabilityConfigurationResponseSchema =
  typeof CreateAvailabilityConfigurationResponseSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainNameSchema = typeof DomainNameSchema.infer

export const UrlSchema = type('string')
  .and(/https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?\/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UrlSchema = typeof UrlSchema.infer

export const ExternalUserNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExternalUserNameSchema = typeof ExternalUserNameSchema.infer

export const PasswordSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PasswordSchema = typeof PasswordSchema.infer

export const EwsAvailabilityProviderSchema = type({
  EwsEndpoint: type(UrlSchema).and(
    type('unknown').describe('The endpoint of the remote EWS server.'),
  ),
  EwsUsername: type(ExternalUserNameSchema).and(
    type('unknown').describe('The username used to authenticate the remote EWS server.'),
  ),
  EwsPassword: type(PasswordSchema).and(
    type('unknown').describe('The password used to authenticate the remote EWS server.'),
  ),
}).describe(
  'Describes an EWS based availability provider. This is only used as input to the service.',
)

export type EwsAvailabilityProviderSchema = typeof EwsAvailabilityProviderSchema.infer

export const LambdaArnSchema = type('string')
  .and(
    /arn:aws:lambda:[a-z]{2}-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9\-_\.]+(:(\$LATEST|[a-zA-Z0-9\-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 49 || ctx.mustBe('at least 49 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LambdaArnSchema = typeof LambdaArnSchema.infer

export const LambdaAvailabilityProviderSchema = type({
  LambdaArn: type(LambdaArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
    ),
  ),
}).describe('Describes a Lambda based availability provider.')

export type LambdaAvailabilityProviderSchema = typeof LambdaAvailabilityProviderSchema.infer

export const CreateAvailabilityConfigurationRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe(
      'An idempotent token that ensures that an API request is executed only once.',
    ),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain to which the provider applies.'),
  ),
  'EwsProvider?': type(EwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
    ),
  ),
})

export type CreateAvailabilityConfigurationRequestSchema =
  typeof CreateAvailabilityConfigurationRequestSchema.infer

export const NameAvailabilityExceptionSchema = type('unknown')

export type NameAvailabilityExceptionSchema = typeof NameAvailabilityExceptionSchema.infer

export const CreateGroupResponseSchema = type({
  'GroupId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group.'),
  ),
})

export type CreateGroupResponseSchema = typeof CreateGroupResponseSchema.infer

export const GroupNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GroupNameSchema = typeof GroupNameSchema.infer

export const CreateGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the group is to be created.'),
  ),
  Name: type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
})

export type CreateGroupRequestSchema = typeof CreateGroupRequestSchema.infer

export const ReservedNameExceptionSchema = type('unknown')

export type ReservedNameExceptionSchema = typeof ReservedNameExceptionSchema.infer

export const CreateImpersonationRoleResponseSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The new impersonation role ID.'),
  ),
})

export type CreateImpersonationRoleResponseSchema =
  typeof CreateImpersonationRoleResponseSchema.infer

export const ImpersonationRoleNameSchema = type('string')
  .and(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRoleNameSchema = typeof ImpersonationRoleNameSchema.infer

export const ImpersonationRoleTypeSchema = type("'FULL_ACCESS' | 'READ_ONLY'")

export type ImpersonationRoleTypeSchema = typeof ImpersonationRoleTypeSchema.infer

export const ImpersonationRoleDescriptionSchema = type('string')
  .and(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationRoleDescriptionSchema = typeof ImpersonationRoleDescriptionSchema.infer

export const ImpersonationRuleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRuleIdSchema = typeof ImpersonationRuleIdSchema.infer

export const ImpersonationRuleNameSchema = type('string')
  .and(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRuleNameSchema = typeof ImpersonationRuleNameSchema.infer

export const ImpersonationRuleDescriptionSchema = type('string')
  .and(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationRuleDescriptionSchema = typeof ImpersonationRuleDescriptionSchema.infer

export const AccessEffectSchema = type("'ALLOW' | 'DENY'")

export type AccessEffectSchema = typeof AccessEffectSchema.infer

export const EntityIdentifierSchema = type('string')
  .and(/[a-zA-Z0-9._%+@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntityIdentifierSchema = typeof EntityIdentifierSchema.infer

export const TargetUsersSchema = type(type(EntityIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type TargetUsersSchema = typeof TargetUsersSchema.infer

export const ImpersonationRuleSchema = type({
  ImpersonationRuleId: type(ImpersonationRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule.'),
  ),
  'Name?': type(ImpersonationRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Description?': type(ImpersonationRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  Effect: type(AccessEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'TargetUsers?': type(TargetUsersSchema).and(
    type('unknown').describe('A list of user IDs that match the rule.'),
  ),
  'NotTargetUsers?': type(TargetUsersSchema).and(
    type('unknown').describe("A list of user IDs that don't match the rule."),
  ),
}).describe('The rules for the given impersonation role.')

export type ImpersonationRuleSchema = typeof ImpersonationRuleSchema.infer

export const ImpersonationRuleListSchema = type(type(ImpersonationRuleSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ImpersonationRuleListSchema = typeof ImpersonationRuleListSchema.infer

export const CreateImpersonationRoleRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization to create the new impersonation role within.',
    ),
  ),
  Name: type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The name of the new impersonation role.'),
  ),
  Type: type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe(
      "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
    ),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The description of the new impersonation role.'),
  ),
  Rules: type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The list of rules for the impersonation role.'),
  ),
})

export type CreateImpersonationRoleRequestSchema = typeof CreateImpersonationRoleRequestSchema.infer

export const MobileDeviceAccessRuleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type MobileDeviceAccessRuleIdSchema = typeof MobileDeviceAccessRuleIdSchema.infer

export const CreateMobileDeviceAccessRuleResponseSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier for the newly created mobile device access rule.'),
  ),
})

export type CreateMobileDeviceAccessRuleResponseSchema =
  typeof CreateMobileDeviceAccessRuleResponseSchema.infer

export const MobileDeviceAccessRuleNameSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type MobileDeviceAccessRuleNameSchema = typeof MobileDeviceAccessRuleNameSchema.infer

export const MobileDeviceAccessRuleDescriptionSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MobileDeviceAccessRuleDescriptionSchema =
  typeof MobileDeviceAccessRuleDescriptionSchema.infer

export const MobileDeviceAccessRuleEffectSchema = type("'ALLOW' | 'DENY'")

export type MobileDeviceAccessRuleEffectSchema = typeof MobileDeviceAccessRuleEffectSchema.infer

export const DeviceTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceTypeSchema = typeof DeviceTypeSchema.infer

export const DeviceTypeListSchema = type(type(DeviceTypeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceTypeListSchema = typeof DeviceTypeListSchema.infer

export const DeviceModelSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceModelSchema = typeof DeviceModelSchema.infer

export const DeviceModelListSchema = type(type(DeviceModelSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceModelListSchema = typeof DeviceModelListSchema.infer

export const DeviceOperatingSystemSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystemSchema = typeof DeviceOperatingSystemSchema.infer

export const DeviceOperatingSystemListSchema = type(type(DeviceOperatingSystemSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceOperatingSystemListSchema = typeof DeviceOperatingSystemListSchema.infer

export const DeviceUserAgentSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceUserAgentSchema = typeof DeviceUserAgentSchema.infer

export const DeviceUserAgentListSchema = type(type(DeviceUserAgentSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceUserAgentListSchema = typeof DeviceUserAgentListSchema.infer

export const CreateMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be created.'),
  ),
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  Name: type(MobileDeviceAccessRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that the rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that the rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that the rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that the rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that the rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('Device user agents that the rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
    ),
  ),
})

export type CreateMobileDeviceAccessRuleRequestSchema =
  typeof CreateMobileDeviceAccessRuleRequestSchema.infer

export const CreateOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The organization ID.'),
  ),
})

export type CreateOrganizationResponseSchema = typeof CreateOrganizationResponseSchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{10}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type DirectoryIdSchema = typeof DirectoryIdSchema.infer

export const OrganizationNameSchema = type('string')
  .and(/^(?!d-)([\da-zA-Z]+)([-][\da-zA-Z]+)*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 62 || ctx.mustBe('at most 62 characters'))

export type OrganizationNameSchema = typeof OrganizationNameSchema.infer

export const HostedZoneIdSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type HostedZoneIdSchema = typeof HostedZoneIdSchema.infer

export const DomainSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('The fully qualified domain name.'),
  ),
  'HostedZoneId?': type(HostedZoneIdSchema).and(
    type('unknown').describe(
      'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
    ),
  ),
}).describe(
  '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
)

export type DomainSchema = typeof DomainSchema.infer

export const DomainsSchema = type(type(DomainSchema).array()).and(type('0 <= unknown[] <= 5'))

export type DomainsSchema = typeof DomainsSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArnSchema = typeof KmsKeyArnSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const CreateOrganizationRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The AWS Directory Service directory ID.'),
  ),
  Alias: type(OrganizationNameSchema).and(type('unknown').describe('The organization alias.')),
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token associated with the request.'),
  ),
  'Domains?': type(DomainsSchema).and(
    type('unknown').describe('The email domains to associate with the organization.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.',
    ),
  ),
  'EnableInteroperability?': type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
    ),
  ),
})

export type CreateOrganizationRequestSchema = typeof CreateOrganizationRequestSchema.infer

export const DirectoryInUseExceptionSchema = type('unknown')

export type DirectoryInUseExceptionSchema = typeof DirectoryInUseExceptionSchema.infer

export const CreateResourceResponseSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the new resource.'),
  ),
})

export type CreateResourceResponseSchema = typeof CreateResourceResponseSchema.infer

export const ResourceNameSchema = type('string')
  .and(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const ResourceTypeSchema = type("'ROOM' | 'EQUIPMENT'")

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const CreateResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is created.',
    ),
  ),
  Name: type(ResourceNameSchema).and(type('unknown').describe('The name of the new resource.')),
  Type: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
    ),
  ),
})

export type CreateResourceRequestSchema = typeof CreateResourceRequestSchema.infer

export const CreateUserResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the new user.'),
  ),
})

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserNameSchema = typeof UserNameSchema.infer

export const StringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type StringSchema = typeof StringSchema.infer

export const CreateUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of the organization for which the user is created.'),
  ),
  Name: type(UserNameSchema).and(
    type('unknown').describe(
      'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
    ),
  ),
  DisplayName: type(StringSchema).and(
    type('unknown').describe('The display name for the new user.'),
  ),
  Password: type(PasswordSchema).and(type('unknown').describe('The password for the new user.')),
})

export type CreateUserRequestSchema = typeof CreateUserRequestSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown')

export type InvalidPasswordExceptionSchema = typeof InvalidPasswordExceptionSchema.infer

export const DeleteAccessControlRuleResponseSchema = type({})

export type DeleteAccessControlRuleResponseSchema =
  typeof DeleteAccessControlRuleResponseSchema.infer

export const AccessControlRuleNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AccessControlRuleNameSchema = typeof AccessControlRuleNameSchema.infer

export const DeleteAccessControlRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
  Name: type(AccessControlRuleNameSchema).and(
    type('unknown').describe('The name of the access control rule.'),
  ),
})

export type DeleteAccessControlRuleRequestSchema = typeof DeleteAccessControlRuleRequestSchema.infer

export const DeleteAliasResponseSchema = type({})

export type DeleteAliasResponseSchema = typeof DeleteAliasResponseSchema.infer

export const DeleteAliasRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the user exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the member (user or group) from which to have the aliases removed.',
    ),
  ),
  Alias: type(EmailAddressSchema).and(
    type('unknown').describe(
      "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
    ),
  ),
})

export type DeleteAliasRequestSchema = typeof DeleteAliasRequestSchema.infer

export const DeleteAvailabilityConfigurationResponseSchema = type({})

export type DeleteAvailabilityConfigurationResponseSchema =
  typeof DeleteAvailabilityConfigurationResponseSchema.infer

export const DeleteAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
    ),
  ),
})

export type DeleteAvailabilityConfigurationRequestSchema =
  typeof DeleteAvailabilityConfigurationRequestSchema.infer

export const DeleteEmailMonitoringConfigurationResponseSchema = type({})

export type DeleteEmailMonitoringConfigurationResponseSchema =
  typeof DeleteEmailMonitoringConfigurationResponseSchema.infer

export const DeleteEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization from which the email monitoring configuration is deleted.',
    ),
  ),
})

export type DeleteEmailMonitoringConfigurationRequestSchema =
  typeof DeleteEmailMonitoringConfigurationRequestSchema.infer

export const DeleteGroupResponseSchema = type({})

export type DeleteGroupResponseSchema = typeof DeleteGroupResponseSchema.infer

export const DeleteGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization that contains the group.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group to be deleted.'),
  ),
})

export type DeleteGroupRequestSchema = typeof DeleteGroupRequestSchema.infer

export const DeleteImpersonationRoleResponseSchema = type({})

export type DeleteImpersonationRoleResponseSchema =
  typeof DeleteImpersonationRoleResponseSchema.infer

export const DeleteImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization from which to delete the impersonation role.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The ID of the impersonation role to delete.'),
  ),
})

export type DeleteImpersonationRoleRequestSchema = typeof DeleteImpersonationRoleRequestSchema.infer

export const DeleteMailboxPermissionsResponseSchema = type({})

export type DeleteMailboxPermissionsResponseSchema =
  typeof DeleteMailboxPermissionsResponseSchema.infer

export const DeleteMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the member (user or group) exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the member (user or group) that owns the mailbox.'),
  ),
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the member (user or group) for which to delete granted permissions.',
    ),
  ),
})

export type DeleteMailboxPermissionsRequestSchema =
  typeof DeleteMailboxPermissionsRequestSchema.infer

export const DeleteMobileDeviceAccessOverrideResponseSchema = type({})

export type DeleteMobileDeviceAccessOverrideResponseSchema =
  typeof DeleteMobileDeviceAccessOverrideResponseSchema.infer

export const DeviceIdSchema = type('string')
  .and(/[A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type DeviceIdSchema = typeof DeviceIdSchema.infer

export const DeleteMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the access override will be deleted.',
    ),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
    ),
  ),
})

export type DeleteMobileDeviceAccessOverrideRequestSchema =
  typeof DeleteMobileDeviceAccessOverrideRequestSchema.infer

export const DeleteMobileDeviceAccessRuleResponseSchema = type({})

export type DeleteMobileDeviceAccessRuleResponseSchema =
  typeof DeleteMobileDeviceAccessRuleResponseSchema.infer

export const DeleteMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be deleted.'),
  ),
  MobileDeviceAccessRuleId: type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule to be deleted.'),
  ),
})

export type DeleteMobileDeviceAccessRuleRequestSchema =
  typeof DeleteMobileDeviceAccessRuleRequestSchema.infer

export const DeleteOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The organization ID.'),
  ),
  'State?': type(StringSchema).and(type('unknown').describe('The state of the organization.')),
})

export type DeleteOrganizationResponseSchema = typeof DeleteOrganizationResponseSchema.infer

export const DeleteOrganizationRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token associated with the request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  DeleteDirectory: type(BooleanSchema).and(
    type('unknown').describe(
      'If true, deletes the AWS Directory Service directory associated with the organization.',
    ),
  ),
})

export type DeleteOrganizationRequestSchema = typeof DeleteOrganizationRequestSchema.infer

export const DeleteResourceResponseSchema = type({})

export type DeleteResourceResponseSchema = typeof DeleteResourceResponseSchema.infer

export const DeleteResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization from which the resource is deleted.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be deleted.'),
  ),
})

export type DeleteResourceRequestSchema = typeof DeleteResourceRequestSchema.infer

export const DeleteRetentionPolicyResponseSchema = type({})

export type DeleteRetentionPolicyResponseSchema = typeof DeleteRetentionPolicyResponseSchema.infer

export const ShortStringSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ShortStringSchema = typeof ShortStringSchema.infer

export const DeleteRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  Id: type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
})

export type DeleteRetentionPolicyRequestSchema = typeof DeleteRetentionPolicyRequestSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponseSchema = typeof DeleteUserResponseSchema.infer

export const DeleteUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization that contains the user to be deleted.'),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user to be deleted.'),
  ),
})

export type DeleteUserRequestSchema = typeof DeleteUserRequestSchema.infer

export const DeregisterFromWorkMailResponseSchema = type({})

export type DeregisterFromWorkMailResponseSchema = typeof DeregisterFromWorkMailResponseSchema.infer

export const DeregisterFromWorkMailRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the WorkMail entity exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the member (user or group) to be updated.'),
  ),
})

export type DeregisterFromWorkMailRequestSchema = typeof DeregisterFromWorkMailRequestSchema.infer

export const DeregisterMailDomainResponseSchema = type({})

export type DeregisterMailDomainResponseSchema = typeof DeregisterMailDomainResponseSchema.infer

export const WorkMailDomainNameSchema = type('string')
  .and(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 209 || ctx.mustBe('at most 209 characters'))

export type WorkMailDomainNameSchema = typeof WorkMailDomainNameSchema.infer

export const DeregisterMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the domain will be deregistered.',
    ),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain to deregister in WorkMail and SES.'),
  ),
})

export type DeregisterMailDomainRequestSchema = typeof DeregisterMailDomainRequestSchema.infer

export const MailDomainInUseExceptionSchema = type('unknown')

export type MailDomainInUseExceptionSchema = typeof MailDomainInUseExceptionSchema.infer

export const InvalidCustomSesConfigurationExceptionSchema = type('unknown')

export type InvalidCustomSesConfigurationExceptionSchema =
  typeof InvalidCustomSesConfigurationExceptionSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArnSchema = typeof RoleArnSchema.infer

export const LogGroupArnSchema = type('string')
  .and(/arn:aws:logs:[a-z\-0-9]*:[0-9]{12}:log-group:([\.\-_\/#A-Za-z0-9]+):\*$/)
  .narrow((data, ctx) => [...data].length >= 47 || ctx.mustBe('at least 47 characters'))
  .narrow((data, ctx) => [...data].length <= 562 || ctx.mustBe('at most 562 characters'))

export type LogGroupArnSchema = typeof LogGroupArnSchema.infer

export const DescribeEmailMonitoringConfigurationResponseSchema = type({
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
    ),
  ),
  'LogGroupArn?': type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
    ),
  ),
})

export type DescribeEmailMonitoringConfigurationResponseSchema =
  typeof DescribeEmailMonitoringConfigurationResponseSchema.infer

export const DescribeEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization for which the email monitoring configuration is described.',
    ),
  ),
})

export type DescribeEmailMonitoringConfigurationRequestSchema =
  typeof DescribeEmailMonitoringConfigurationRequestSchema.infer

export const EntityStateSchema = type("'ENABLED' | 'DISABLED' | 'DELETED'")

export type EntityStateSchema = typeof EntityStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const DescribeGroupResponseSchema = type({
  'GroupId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the described group.'),
  ),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the described group.')),
  'Email?': type(EmailAddressSchema).and(
    type('unknown').describe('The email of the described group.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeGroupResponseSchema = typeof DescribeGroupResponseSchema.infer

export const DescribeGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the group to be described.'),
  ),
})

export type DescribeGroupRequestSchema = typeof DescribeGroupRequestSchema.infer

export const DescribeInboundDmarcSettingsResponseSchema = type({
  'Enforced?': type(BooleanSchema).and(
    type('unknown').describe('Lists the enforcement setting of the applied policy.'),
  ),
})

export type DescribeInboundDmarcSettingsResponseSchema =
  typeof DescribeInboundDmarcSettingsResponseSchema.infer

export const DescribeInboundDmarcSettingsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('Lists the ID of the given organization.'),
  ),
})

export type DescribeInboundDmarcSettingsRequestSchema =
  typeof DescribeInboundDmarcSettingsRequestSchema.infer

export const DescriptionSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type DescriptionSchema = typeof DescriptionSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[A-Za-z0-9.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketNameSchema = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/[A-Za-z0-9!_.*'()\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type S3ObjectKeySchema = typeof S3ObjectKeySchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type PercentageSchema = typeof PercentageSchema.infer

export const MailboxExportJobStateSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'")

export type MailboxExportJobStateSchema = typeof MailboxExportJobStateSchema.infer

export const MailboxExportErrorInfoSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MailboxExportErrorInfoSchema = typeof MailboxExportErrorInfoSchema.infer

export const DescribeMailboxExportJobResponseSchema = type({
  'EntityId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
    ),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
    ),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  'S3Prefix?': type(S3ObjectKeySchema).and(type('unknown').describe('The S3 bucket prefix.')),
  'S3Path?': type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'The path to the S3 bucket and file that the mailbox export job is exporting to.',
    ),
  ),
  'EstimatedProgress?': type(PercentageSchema).and(
    type('unknown').describe(
      'The estimated progress of the mailbox export job, in percentage points.',
    ),
  ),
  'State?': type(MailboxExportJobStateSchema).and(
    type('unknown').describe('The state of the mailbox export job.'),
  ),
  'ErrorInfo?': type(MailboxExportErrorInfoSchema).and(
    type('unknown').describe('Error information for failed mailbox export jobs.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job start timestamp.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job end timestamp.'),
  ),
})

export type DescribeMailboxExportJobResponseSchema =
  typeof DescribeMailboxExportJobResponseSchema.infer

export const DescribeMailboxExportJobRequestSchema = type({
  JobId: type(MailboxExportJobIdSchema).and(type('unknown').describe('The mailbox export job ID.')),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type DescribeMailboxExportJobRequestSchema =
  typeof DescribeMailboxExportJobRequestSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceNameSchema = typeof AmazonResourceNameSchema.infer

export const DescribeOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of an organization.'),
  ),
  'Alias?': type(OrganizationNameSchema).and(
    type('unknown').describe('The alias for an organization.'),
  ),
  'State?': type(StringSchema).and(type('unknown').describe('The state of an organization.')),
  'DirectoryId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the directory associated with an WorkMail organization.',
    ),
  ),
  'DirectoryType?': type(StringSchema).and(
    type('unknown').describe('The type of directory associated with the WorkMail organization.'),
  ),
  'DefaultMailDomain?': type(StringSchema).and(
    type('unknown').describe('The default mail domain associated with the organization.'),
  ),
  'CompletedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
    ),
  ),
  'ARN?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the organization.'),
  ),
})

export type DescribeOrganizationResponseSchema = typeof DescribeOrganizationResponseSchema.infer

export const DescribeOrganizationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization to be described.'),
  ),
})

export type DescribeOrganizationRequestSchema = typeof DescribeOrganizationRequestSchema.infer

export const BookingOptionsSchema = type({
  'AutoAcceptRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
    ),
  ),
  'AutoDeclineRecurringRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically decline any recurring requests.",
    ),
  ),
  'AutoDeclineConflictingRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically decline any conflicting requests.",
    ),
  ),
}).describe(
  'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
)

export type BookingOptionsSchema = typeof BookingOptionsSchema.infer

export const DescribeResourceResponseSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the described resource.'),
  ),
  'Email?': type(EmailAddressSchema).and(
    type('unknown').describe('The email of the described resource.'),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the described resource.'),
  ),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the described resource.'),
  ),
  'BookingOptions?': type(BookingOptionsSchema).and(
    type('unknown').describe('The booking options for the described resource.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeResourceResponseSchema = typeof DescribeResourceResponseSchema.infer

export const DescribeResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is described.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be described.'),
  ),
})

export type DescribeResourceRequestSchema = typeof DescribeResourceRequestSchema.infer

export const UserRoleSchema = type("'USER' | 'RESOURCE' | 'SYSTEM_USER'")

export type UserRoleSchema = typeof UserRoleSchema.infer

export const DescribeUserResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the described user.'),
  ),
  'Name?': type(UserNameSchema).and(type('unknown').describe('The name for the user.')),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the user.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The display name of the user.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
    ),
  ),
  'UserRole?': type(UserRoleSchema).and(
    type('unknown').describe(
      'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeUserResponseSchema = typeof DescribeUserResponseSchema.infer

export const DescribeUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the user exists.'),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the user to be described.'),
  ),
})

export type DescribeUserRequestSchema = typeof DescribeUserRequestSchema.infer

export const DisassociateDelegateFromResourceResponseSchema = type({})

export type DisassociateDelegateFromResourceResponseSchema =
  typeof DisassociateDelegateFromResourceResponseSchema.infer

export const DisassociateDelegateFromResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the resource exists.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      "The identifier of the resource from which delegates' set members are removed. ",
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      "The identifier for the member (user, group) to be removed from the resource's delegates.",
    ),
  ),
})

export type DisassociateDelegateFromResourceRequestSchema =
  typeof DisassociateDelegateFromResourceRequestSchema.infer

export const DisassociateMemberFromGroupResponseSchema = type({})

export type DisassociateMemberFromGroupResponseSchema =
  typeof DisassociateMemberFromGroupResponseSchema.infer

export const DisassociateMemberFromGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the group from which members are removed.'),
  ),
  MemberId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the member to be removed to the group.'),
  ),
})

export type DisassociateMemberFromGroupRequestSchema =
  typeof DisassociateMemberFromGroupRequestSchema.infer

export const AccessControlRuleEffectSchema = type("'ALLOW' | 'DENY'")

export type AccessControlRuleEffectSchema = typeof AccessControlRuleEffectSchema.infer

export const AccessControlRuleNameListSchema = type(type(AccessControlRuleNameSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AccessControlRuleNameListSchema = typeof AccessControlRuleNameListSchema.infer

export const GetAccessControlEffectResponseSchema = type({
  'Effect?': type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  'MatchedRules?': type(AccessControlRuleNameListSchema).and(
    type('unknown').describe('The rules that match the given parameters, resulting in an effect.'),
  ),
})

export type GetAccessControlEffectResponseSchema = typeof GetAccessControlEffectResponseSchema.infer

export const IpAddressSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type IpAddressSchema = typeof IpAddressSchema.infer

export const AccessControlRuleActionSchema = type('string')
  .and(/[a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AccessControlRuleActionSchema = typeof AccessControlRuleActionSchema.infer

export const GetAccessControlEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
  IpAddress: type(IpAddressSchema).and(type('unknown').describe('The IPv4 address.')),
  Action: type(AccessControlRuleActionSchema).and(
    type('unknown').describe(
      'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserId?': type(WorkMailIdentifierSchema).and(type('unknown').describe('The user ID.')),
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID.'),
  ),
})

export type GetAccessControlEffectRequestSchema = typeof GetAccessControlEffectRequestSchema.infer

export const FolderNameSchema = type(
  "'INBOX' | 'DELETED_ITEMS' | 'SENT_ITEMS' | 'DRAFTS' | 'JUNK_EMAIL'",
)

export type FolderNameSchema = typeof FolderNameSchema.infer

export const RetentionActionSchema = type("'NONE' | 'DELETE' | 'PERMANENTLY_DELETE'")

export type RetentionActionSchema = typeof RetentionActionSchema.infer

export const RetentionPeriodSchema = type('number.integer >= 1 & number.integer <= 730')

export type RetentionPeriodSchema = typeof RetentionPeriodSchema.infer

export const FolderConfigurationSchema = type({
  Name: type(FolderNameSchema).and(type('unknown').describe('The folder name.')),
  Action: type(RetentionActionSchema).and(
    type('unknown').describe(
      'The action to take on the folder contents at the end of the folder configuration period.',
    ),
  ),
  'Period?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'The number of days for which the folder-configuration action applies.',
    ),
  ),
}).describe("The configuration applied to an organization's folders by its retention policy.")

export type FolderConfigurationSchema = typeof FolderConfigurationSchema.infer

export const FolderConfigurationsSchema = type(FolderConfigurationSchema).array()

export type FolderConfigurationsSchema = typeof FolderConfigurationsSchema.infer

export const GetDefaultRetentionPolicyResponseSchema = type({
  'Id?': type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
  'Name?': type(ShortStringSchema).and(type('unknown').describe('The retention policy name.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The retention policy description.'),
  ),
  'FolderConfigurations?': type(FolderConfigurationsSchema).and(
    type('unknown').describe('The retention policy folder configurations.'),
  ),
})

export type GetDefaultRetentionPolicyResponseSchema =
  typeof GetDefaultRetentionPolicyResponseSchema.infer

export const GetDefaultRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type GetDefaultRetentionPolicyRequestSchema =
  typeof GetDefaultRetentionPolicyRequestSchema.infer

export const GetImpersonationRoleResponseSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID.'),
  ),
  'Name?': type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The impersonation role name.'),
  ),
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The impersonation role description.'),
  ),
  'Rules?': type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The list of rules for the given impersonation role.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was last modified.'),
  ),
})

export type GetImpersonationRoleResponseSchema = typeof GetImpersonationRoleResponseSchema.infer

export const GetImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization from which to retrieve the impersonation role.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to retrieve.'),
  ),
})

export type GetImpersonationRoleRequestSchema = typeof GetImpersonationRoleRequestSchema.infer

export const ImpersonationMatchedRuleSchema = type({
  'ImpersonationRuleId?': type(ImpersonationRuleIdSchema).and(
    type('unknown').describe('The ID of the rule that matched the input'),
  ),
  'Name?': type(ImpersonationRuleNameSchema).and(
    type('unknown').describe('The name of the rule that matched the input.'),
  ),
}).describe('The impersonation rule that matched the input.')

export type ImpersonationMatchedRuleSchema = typeof ImpersonationMatchedRuleSchema.infer

export const ImpersonationMatchedRuleListSchema = type(
  type(ImpersonationMatchedRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type ImpersonationMatchedRuleListSchema = typeof ImpersonationMatchedRuleListSchema.infer

export const GetImpersonationRoleEffectResponseSchema = type({
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'Effect?': type(AccessEffectSchema).and(
    type('unknown').describe(
      ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'MatchedRules?': type(ImpersonationMatchedRuleListSchema).and(
    type('unknown').describe(
      'A list of the rules that match the input and produce the configured effect.',
    ),
  ),
})

export type GetImpersonationRoleEffectResponseSchema =
  typeof GetImpersonationRoleEffectResponseSchema.infer

export const GetImpersonationRoleEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization where the impersonation role is defined.'),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to test.'),
  ),
  TargetUser: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
})

export type GetImpersonationRoleEffectRequestSchema =
  typeof GetImpersonationRoleEffectRequestSchema.infer

export const DnsRecordSchema = type({
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
    ),
  ),
  'Hostname?': type(StringSchema).and(
    type('unknown').describe('The DNS hostname.- For example, <code>domain.example.com</code>.'),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value returned by the DNS for a query to that hostname and record type.',
    ),
  ),
}).describe('A DNS record uploaded to your DNS provider.')

export type DnsRecordSchema = typeof DnsRecordSchema.infer

export const DnsRecordsSchema = type(DnsRecordSchema).array()

export type DnsRecordsSchema = typeof DnsRecordsSchema.infer

export const DnsRecordVerificationStatusSchema = type("'PENDING' | 'VERIFIED' | 'FAILED'")

export type DnsRecordVerificationStatusSchema = typeof DnsRecordVerificationStatusSchema.infer

export const GetMailDomainResponseSchema = type({
  'Records?': type(DnsRecordsSchema).and(
    type('unknown').describe(
      'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
    ),
  ),
  'IsTestDomain?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
    ),
  ),
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the domain is the default domain for your organization.',
    ),
  ),
  'OwnershipVerificationStatus?': type(DnsRecordVerificationStatusSchema).and(
    type('unknown').describe(' Indicates the status of the domain ownership verification.'),
  ),
  'DkimVerificationStatus?': type(DnsRecordVerificationStatusSchema).and(
    type('unknown').describe('Indicates the status of a DKIM verification.'),
  ),
})

export type GetMailDomainResponseSchema = typeof GetMailDomainResponseSchema.infer

export const GetMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which the domain is retrieved.'),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain from which you want to retrieve details.'),
  ),
})

export type GetMailDomainRequestSchema = typeof GetMailDomainRequestSchema.infer

export const MailboxQuotaSchema = type('number.integer >= 1')

export type MailboxQuotaSchema = typeof MailboxQuotaSchema.infer

export const MailboxSizeSchema = type('number >= 0')

export type MailboxSizeSchema = typeof MailboxSizeSchema.infer

export const GetMailboxDetailsResponseSchema = type({
  'MailboxQuota?': type(MailboxQuotaSchema).and(
    type('unknown').describe('The maximum allowed mailbox size, in MB, for the specified user.'),
  ),
  'MailboxSize?': type(MailboxSizeSchema).and(
    type('unknown').describe('The current mailbox size, in MB, for the specified user.'),
  ),
})

export type GetMailboxDetailsResponseSchema = typeof GetMailboxDetailsResponseSchema.infer

export const GetMailboxDetailsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the user whose mailbox details are being requested.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the user whose mailbox details are being requested.',
    ),
  ),
})

export type GetMailboxDetailsRequestSchema = typeof GetMailboxDetailsRequestSchema.infer

export const MobileDeviceAccessMatchedRuleSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('Identifier of the rule that a simulated user matches.'),
  ),
  'Name?': type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('Name of a rule that a simulated user matches.'),
  ),
}).describe('The rule that a simulated user matches.')

export type MobileDeviceAccessMatchedRuleSchema = typeof MobileDeviceAccessMatchedRuleSchema.infer

export const MobileDeviceAccessMatchedRuleListSchema = type(
  type(MobileDeviceAccessMatchedRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type MobileDeviceAccessMatchedRuleListSchema =
  typeof MobileDeviceAccessMatchedRuleListSchema.infer

export const GetMobileDeviceAccessEffectResponseSchema = type({
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
    ),
  ),
  'MatchedRules?': type(MobileDeviceAccessMatchedRuleListSchema).and(
    type('unknown').describe(
      'A list of the rules which matched the simulated user input and produced the effect.',
    ),
  ),
})

export type GetMobileDeviceAccessEffectResponseSchema =
  typeof GetMobileDeviceAccessEffectResponseSchema.infer

export const GetMobileDeviceAccessEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization to simulate the access effect for.'),
  ),
  'DeviceType?': type(DeviceTypeSchema).and(
    type('unknown').describe('Device type the simulated user will report.'),
  ),
  'DeviceModel?': type(DeviceModelSchema).and(
    type('unknown').describe('Device model the simulated user will report.'),
  ),
  'DeviceOperatingSystem?': type(DeviceOperatingSystemSchema).and(
    type('unknown').describe('Device operating system the simulated user will report.'),
  ),
  'DeviceUserAgent?': type(DeviceUserAgentSchema).and(
    type('unknown').describe('Device user agent the simulated user will report.'),
  ),
})

export type GetMobileDeviceAccessEffectRequestSchema =
  typeof GetMobileDeviceAccessEffectRequestSchema.infer

export const GetMobileDeviceAccessOverrideResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The WorkMail user to which the access override applies.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The device to which the access override applies.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was first created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date the description was last modified.'),
  ),
})

export type GetMobileDeviceAccessOverrideResponseSchema =
  typeof GetMobileDeviceAccessOverrideResponseSchema.infer

export const GetMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization to which you want to apply the override.'),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
    ),
  ),
})

export type GetMobileDeviceAccessOverrideRequestSchema =
  typeof GetMobileDeviceAccessOverrideRequestSchema.infer

export const AccessControlRuleDescriptionSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AccessControlRuleDescriptionSchema = typeof AccessControlRuleDescriptionSchema.infer

export const IpRangeSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\/([0-9]|[12][0-9]|3[0-2])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))

export type IpRangeSchema = typeof IpRangeSchema.infer

export const IpRangeListSchema = type(type(IpRangeSchema).array()).and(
  type('0 <= unknown[] <= 1024'),
)

export type IpRangeListSchema = typeof IpRangeListSchema.infer

export const ActionsListSchema = type(type(AccessControlRuleActionSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ActionsListSchema = typeof ActionsListSchema.infer

export const UserIdListSchema = type(type(WorkMailIdentifierSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type UserIdListSchema = typeof UserIdListSchema.infer

export const ImpersonationRoleIdListSchema = type(type(ImpersonationRoleIdSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ImpersonationRoleIdListSchema = typeof ImpersonationRoleIdListSchema.infer

export const AccessControlRuleSchema = type({
  'Name?': type(AccessControlRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Effect?': type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  'Description?': type(AccessControlRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  'IpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to include in the rule.'),
  ),
  'NotIpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to exclude from the rule.'),
  ),
  'Actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'NotActions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to include in the rule.'),
  ),
  'NotUserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to exclude from the rule.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date that the rule was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date that the rule was modified.'),
  ),
  'ImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to include in the rule.'),
  ),
  'NotImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to exclude from the rule.'),
  ),
}).describe('A rule that controls access to an WorkMail organization.')

export type AccessControlRuleSchema = typeof AccessControlRuleSchema.infer

export const AccessControlRulesListSchema = type(type(AccessControlRuleSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AccessControlRulesListSchema = typeof AccessControlRulesListSchema.infer

export const ListAccessControlRulesResponseSchema = type({
  'Rules?': type(AccessControlRulesListSchema).and(
    type('unknown').describe('The access control rules.'),
  ),
})

export type ListAccessControlRulesResponseSchema = typeof ListAccessControlRulesResponseSchema.infer

export const ListAccessControlRulesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
})

export type ListAccessControlRulesRequestSchema = typeof ListAccessControlRulesRequestSchema.infer

export const AliasesSchema = type(EmailAddressSchema).array()

export type AliasesSchema = typeof AliasesSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\S\s]*|[a-zA-Z0-9\/+=]{1,1024}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListAliasesResponseSchema = type({
  'Aliases?': type(AliasesSchema).and(type('unknown').describe("The entity's paginated aliases.")),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListAliasesResponseSchema = typeof ListAliasesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAliasesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the entity exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the entity for which to list the aliases.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListAliasesRequestSchema = typeof ListAliasesRequestSchema.infer

export const AvailabilityProviderTypeSchema = type("'EWS' | 'LAMBDA'")

export type AvailabilityProviderTypeSchema = typeof AvailabilityProviderTypeSchema.infer

export const RedactedEwsAvailabilityProviderSchema = type({
  'EwsEndpoint?': type(UrlSchema).and(
    type('unknown').describe('The endpoint of the remote EWS server.'),
  ),
  'EwsUsername?': type(ExternalUserNameSchema).and(
    type('unknown').describe('The username used to authenticate the remote EWS server.'),
  ),
}).describe(
  'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
)

export type RedactedEwsAvailabilityProviderSchema =
  typeof RedactedEwsAvailabilityProviderSchema.infer

export const AvailabilityConfigurationSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('Displays the domain to which the provider applies.'),
  ),
  'ProviderType?': type(AvailabilityProviderTypeSchema).and(
    type('unknown').describe('Displays the provider type that applies to this domain.'),
  ),
  'EwsProvider?': type(RedactedEwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
    ),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the availability configuration was created.',
    ),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the availability configuration was last modified.',
    ),
  ),
}).describe(
  "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
)

export type AvailabilityConfigurationSchema = typeof AvailabilityConfigurationSchema.infer

export const AvailabilityConfigurationListSchema = type(AvailabilityConfigurationSchema).array()

export type AvailabilityConfigurationListSchema = typeof AvailabilityConfigurationListSchema.infer

export const ListAvailabilityConfigurationsResponseSchema = type({
  'AvailabilityConfigurations?': type(AvailabilityConfigurationListSchema).and(
    type('unknown').describe(
      "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
    ),
  ),
})

export type ListAvailabilityConfigurationsResponseSchema =
  typeof ListAvailabilityConfigurationsResponseSchema.infer

export const ListAvailabilityConfigurationsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
})

export type ListAvailabilityConfigurationsRequestSchema =
  typeof ListAvailabilityConfigurationsRequestSchema.infer

export const MemberTypeSchema = type("'GROUP' | 'USER'")

export type MemberTypeSchema = typeof MemberTypeSchema.infer

export const MemberSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The identifier of the member.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the member.')),
  'Type?': type(MemberTypeSchema).and(type('unknown').describe('A member can be a user or group.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the member, which can be ENABLED, DISABLED, or DELETED.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the member was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the member was disabled from WorkMail use.'),
  ),
}).describe('The representation of a user or group.')

export type MemberSchema = typeof MemberSchema.infer

export const MembersSchema = type(MemberSchema).array()

export type MembersSchema = typeof MembersSchema.infer

export const ListGroupMembersResponseSchema = type({
  'Members?': type(MembersSchema).and(
    type('unknown').describe('The members associated to the group.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
})

export type ListGroupMembersResponseSchema = typeof ListGroupMembersResponseSchema.infer

export const ListGroupMembersRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the group to which the members (users or groups) are associated.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListGroupMembersRequestSchema = typeof ListGroupMembersRequestSchema.infer

export const GroupSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the group.')),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe('The state of the group, which can be ENABLED, DISABLED, or DELETED.'),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the group was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the group was disabled from WorkMail use.'),
  ),
}).describe('The representation of an WorkMail group.')

export type GroupSchema = typeof GroupSchema.infer

export const GroupsSchema = type(GroupSchema).array()

export type GroupsSchema = typeof GroupsSchema.infer

export const ListGroupsResponseSchema = type({
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe('The overview of groups for an organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListGroupsResponseSchema = typeof ListGroupsResponseSchema.infer

export const ListGroupsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the groups exist.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListGroupsRequestSchema = typeof ListGroupsRequestSchema.infer

export const ImpersonationRoleSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The identifier of the impersonation role.'),
  ),
  'Name?': type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The impersonation role name.'),
  ),
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was last modified.'),
  ),
}).describe('An impersonation role for the given WorkMail organization.')

export type ImpersonationRoleSchema = typeof ImpersonationRoleSchema.infer

export const ImpersonationRoleListSchema = type(type(ImpersonationRoleSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ImpersonationRoleListSchema = typeof ImpersonationRoleListSchema.infer

export const ListImpersonationRolesResponseSchema = type({
  'Roles?': type(ImpersonationRoleListSchema).and(
    type('unknown').describe(
      'The list of impersonation roles under the given WorkMail organization.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
    ),
  ),
})

export type ListImpersonationRolesResponseSchema = typeof ListImpersonationRolesResponseSchema.infer

export const ListImpersonationRolesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization to which the listed impersonation roles belong.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token used to retrieve the next page of results. The first call doesn't require a token.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results returned in a single call.'),
  ),
})

export type ListImpersonationRolesRequestSchema = typeof ListImpersonationRolesRequestSchema.infer

export const MailDomainSummarySchema = type({
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('The domain name.')),
  'DefaultDomain?': type(BooleanSchema).and(
    type('unknown').describe('Whether the domain is default or not.'),
  ),
}).describe('The data for a given domain.')

export type MailDomainSummarySchema = typeof MailDomainSummarySchema.infer

export const MailDomainsSchema = type(MailDomainSummarySchema).array()

export type MailDomainsSchema = typeof MailDomainsSchema.infer

export const ListMailDomainsResponseSchema = type({
  'MailDomains?': type(MailDomainsSchema).and(
    type('unknown').describe(
      "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListMailDomainsResponseSchema = typeof ListMailDomainsResponseSchema.infer

export const ListMailDomainsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list domains.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
})

export type ListMailDomainsRequestSchema = typeof ListMailDomainsRequestSchema.infer

export const MailboxExportJobSchema = type({
  'JobId?': type(MailboxExportJobIdSchema).and(
    type('unknown').describe('The identifier of the mailbox export job.'),
  ),
  'EntityId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  'S3Path?': type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'The path to the S3 bucket and file that the mailbox export job exports to.',
    ),
  ),
  'EstimatedProgress?': type(PercentageSchema).and(
    type('unknown').describe(
      'The estimated progress of the mailbox export job, in percentage points.',
    ),
  ),
  'State?': type(MailboxExportJobStateSchema).and(
    type('unknown').describe('The state of the mailbox export job.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job start timestamp.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job end timestamp.'),
  ),
}).describe(
  'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
)

export type MailboxExportJobSchema = typeof MailboxExportJobSchema.infer

export const JobsSchema = type(MailboxExportJobSchema).array()

export type JobsSchema = typeof JobsSchema.infer

export const ListMailboxExportJobsResponseSchema = type({
  'Jobs?': type(JobsSchema).and(type('unknown').describe('The mailbox export job details.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListMailboxExportJobsResponseSchema = typeof ListMailboxExportJobsResponseSchema.infer

export const ListMailboxExportJobsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMailboxExportJobsRequestSchema = typeof ListMailboxExportJobsRequestSchema.infer

export const PermissionTypeSchema = type("'FULL_ACCESS' | 'SEND_AS' | 'SEND_ON_BEHALF'")

export type PermissionTypeSchema = typeof PermissionTypeSchema.infer

export const PermissionValuesSchema = type(PermissionTypeSchema).array()

export type PermissionValuesSchema = typeof PermissionValuesSchema.infer

export const PermissionSchema = type({
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource to which the permissions are granted.',
    ),
  ),
  GranteeType: type(MemberTypeSchema).and(
    type('unknown').describe('The type of user, group, or resource referred to in GranteeId.'),
  ),
  PermissionValues: type(PermissionValuesSchema).and(
    type('unknown').describe(
      'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
    ),
  ),
}).describe(
  'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
)

export type PermissionSchema = typeof PermissionSchema.infer

export const PermissionsSchema = type(PermissionSchema).array()

export type PermissionsSchema = typeof PermissionsSchema.infer

export const ListMailboxPermissionsResponseSchema = type({
  'Permissions?': type(PermissionsSchema).and(
    type('unknown').describe('One page of the user, group, or resource mailbox permissions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListMailboxPermissionsResponseSchema = typeof ListMailboxPermissionsResponseSchema.infer

export const ListMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource for which to list mailbox permissions.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMailboxPermissionsRequestSchema = typeof ListMailboxPermissionsRequestSchema.infer

export const MobileDeviceAccessOverrideSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The WorkMail user to which the access override applies.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The device to which the override applies.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was first created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was last modified.'),
  ),
}).describe('The override object.')

export type MobileDeviceAccessOverrideSchema = typeof MobileDeviceAccessOverrideSchema.infer

export const MobileDeviceAccessOverridesListSchema = type(MobileDeviceAccessOverrideSchema).array()

export type MobileDeviceAccessOverridesListSchema =
  typeof MobileDeviceAccessOverridesListSchema.infer

export const ListMobileDeviceAccessOverridesResponseSchema = type({
  'Overrides?': type(MobileDeviceAccessOverridesListSchema).and(
    type('unknown').describe(
      'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
    ),
  ),
})

export type ListMobileDeviceAccessOverridesResponseSchema =
  typeof ListMobileDeviceAccessOverridesResponseSchema.infer

export const ListMobileDeviceAccessOverridesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization under which to list mobile device access overrides.',
    ),
  ),
  'UserId?': type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The mobile device to which the access override applies.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMobileDeviceAccessOverridesRequestSchema =
  typeof ListMobileDeviceAccessOverridesRequestSchema.infer

export const MobileDeviceAccessRuleSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The ID assigned to a mobile access rule.'),
  ),
  'Name?': type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('The name of a mobile access rule.'),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The description of a mobile access rule.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that a rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that a rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that a rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that a rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that a rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('Device user agents that a rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
    ),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which an access rule was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which an access rule was modified.'),
  ),
}).describe('A rule that controls access to mobile devices for an WorkMail group.')

export type MobileDeviceAccessRuleSchema = typeof MobileDeviceAccessRuleSchema.infer

export const MobileDeviceAccessRulesListSchema = type(
  type(MobileDeviceAccessRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type MobileDeviceAccessRulesListSchema = typeof MobileDeviceAccessRulesListSchema.infer

export const ListMobileDeviceAccessRulesResponseSchema = type({
  'Rules?': type(MobileDeviceAccessRulesListSchema).and(
    type('unknown').describe(
      'The list of mobile device access rules that exist under the specified WorkMail organization.',
    ),
  ),
})

export type ListMobileDeviceAccessRulesResponseSchema =
  typeof ListMobileDeviceAccessRulesResponseSchema.infer

export const ListMobileDeviceAccessRulesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list the rules.'),
  ),
})

export type ListMobileDeviceAccessRulesRequestSchema =
  typeof ListMobileDeviceAccessRulesRequestSchema.infer

export const OrganizationSummarySchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier associated with the organization.'),
  ),
  'Alias?': type(OrganizationNameSchema).and(
    type('unknown').describe('The alias associated with the organization.'),
  ),
  'DefaultMailDomain?': type(DomainNameSchema).and(
    type('unknown').describe('The default email domain associated with the organization.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
    ),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe('The state associated with the organization.'),
  ),
}).describe('The representation of an organization.')

export type OrganizationSummarySchema = typeof OrganizationSummarySchema.infer

export const OrganizationSummariesSchema = type(OrganizationSummarySchema).array()

export type OrganizationSummariesSchema = typeof OrganizationSummariesSchema.infer

export const ListOrganizationsResponseSchema = type({
  'OrganizationSummaries?': type(OrganizationSummariesSchema).and(
    type('unknown').describe(
      'The overview of owned organizations presented as a list of organization summaries.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListOrganizationsResponseSchema = typeof ListOrganizationsResponseSchema.infer

export const ListOrganizationsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListOrganizationsRequestSchema = typeof ListOrganizationsRequestSchema.infer

export const DelegateSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      "The identifier for the user or group associated as the resource's delegate.",
    ),
  ),
  Type: type(MemberTypeSchema).and(
    type('unknown').describe('The type of the delegate: user or group.'),
  ),
}).describe(
  'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
)

export type DelegateSchema = typeof DelegateSchema.infer

export const ResourceDelegatesSchema = type(DelegateSchema).array()

export type ResourceDelegatesSchema = typeof ResourceDelegatesSchema.infer

export const ListResourceDelegatesResponseSchema = type({
  'Delegates?': type(ResourceDelegatesSchema).and(
    type('unknown').describe("One page of the resource's delegates."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
    ),
  ),
})

export type ListResourceDelegatesResponseSchema = typeof ListResourceDelegatesResponseSchema.infer

export const ListResourceDelegatesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the resource for which delegates are listed.',
    ),
  ),
  ResourceId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the resource whose delegates are listed.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate through the delegates associated with a resource.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of maximum results in a page.'),
  ),
})

export type ListResourceDelegatesRequestSchema = typeof ListResourceDelegatesRequestSchema.infer

export const ResourceSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the resource.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the resource.')),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the resource.')),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource: equipment or room.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the resource, which can be ENABLED, DISABLED, or DELETED.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the resource was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date indicating when the resource was disabled from WorkMail use.',
    ),
  ),
}).describe('The representation of a resource.')

export type ResourceSchema = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array()

export type ResourcesSchema = typeof ResourcesSchema.infer

export const ListResourcesResponseSchema = type({
  'Resources?': type(ResourcesSchema).and(
    type('unknown').describe("One page of the organization's resource representation."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
    ),
  ),
})

export type ListResourcesResponseSchema = typeof ListResourcesResponseSchema.infer

export const ListResourcesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the resources exist.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListResourcesRequestSchema = typeof ListResourcesRequestSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag applied to a resource.')

export type TagSchema = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagListSchema = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const UserSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the user.')),
  'Name?': type(UserNameSchema).and(type('unknown').describe('The name of the user.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The display name of the user.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe('The state of the user, which can be ENABLED, DISABLED, or DELETED.'),
  ),
  'UserRole?': type(UserRoleSchema).and(type('unknown').describe('The role of the user.')),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the user was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the user was disabled from WorkMail use.'),
  ),
}).describe('The representation of an WorkMail user.')

export type UserSchema = typeof UserSchema.infer

export const UsersSchema = type(UserSchema).array()

export type UsersSchema = typeof UsersSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UsersSchema).and(
    type('unknown').describe('The overview of users for an organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
    ),
  ),
})

export type ListUsersResponseSchema = typeof ListUsersResponseSchema.infer

export const ListUsersRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the users exist.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListUsersRequestSchema = typeof ListUsersRequestSchema.infer

export const PutAccessControlRuleResponseSchema = type({})

export type PutAccessControlRuleResponseSchema = typeof PutAccessControlRuleResponseSchema.infer

export const PutAccessControlRuleRequestSchema = type({
  Name: type(AccessControlRuleNameSchema).and(type('unknown').describe('The rule name.')),
  Effect: type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  Description: type(AccessControlRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  'IpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to include in the rule.'),
  ),
  'NotIpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to exclude from the rule.'),
  ),
  'Actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'NotActions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to include in the rule.'),
  ),
  'NotUserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to exclude from the rule.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of the organization.'),
  ),
  'ImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to include in the rule.'),
  ),
  'NotImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to exclude from the rule.'),
  ),
})

export type PutAccessControlRuleRequestSchema = typeof PutAccessControlRuleRequestSchema.infer

export const PutEmailMonitoringConfigurationResponseSchema = type({})

export type PutEmailMonitoringConfigurationResponseSchema =
  typeof PutEmailMonitoringConfigurationResponseSchema.infer

export const PutEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization for which the email monitoring configuration is set.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
    ),
  ),
  LogGroupArn: type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
    ),
  ),
})

export type PutEmailMonitoringConfigurationRequestSchema =
  typeof PutEmailMonitoringConfigurationRequestSchema.infer

export const PutInboundDmarcSettingsResponseSchema = type({})

export type PutInboundDmarcSettingsResponseSchema =
  typeof PutInboundDmarcSettingsResponseSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObjectSchema = typeof BooleanObjectSchema.infer

export const PutInboundDmarcSettingsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization that you are applying the DMARC policy to.',
    ),
  ),
  Enforced: type(BooleanObjectSchema).and(
    type('unknown').describe("Enforces or suspends a policy after it's applied."),
  ),
})

export type PutInboundDmarcSettingsRequestSchema = typeof PutInboundDmarcSettingsRequestSchema.infer

export const PutMailboxPermissionsResponseSchema = type({})

export type PutMailboxPermissionsResponseSchema = typeof PutMailboxPermissionsResponseSchema.infer

export const PutMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource for which to update mailbox permissions.',
    ),
  ),
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource to which to grant the permissions.',
    ),
  ),
  PermissionValues: type(PermissionValuesSchema).and(
    type('unknown').describe(
      'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
    ),
  ),
})

export type PutMailboxPermissionsRequestSchema = typeof PutMailboxPermissionsRequestSchema.infer

export const PutMobileDeviceAccessOverrideResponseSchema = type({})

export type PutMobileDeviceAccessOverrideResponseSchema =
  typeof PutMobileDeviceAccessOverrideResponseSchema.infer

export const PutMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'Identifies the WorkMail organization for which you create the override.',
    ),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
    ),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
})

export type PutMobileDeviceAccessOverrideRequestSchema =
  typeof PutMobileDeviceAccessOverrideRequestSchema.infer

export const PutRetentionPolicyResponseSchema = type({})

export type PutRetentionPolicyResponseSchema = typeof PutRetentionPolicyResponseSchema.infer

export const PolicyDescriptionSchema = type('string')
  .and(/[\w\d\s\S\-!?=,.;:'_]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PolicyDescriptionSchema = typeof PolicyDescriptionSchema.infer

export const PutRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  'Id?': type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
  Name: type(ShortStringSchema).and(type('unknown').describe('The retention policy name.')),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('The retention policy description.'),
  ),
  FolderConfigurations: type(FolderConfigurationsSchema).and(
    type('unknown').describe('The retention policy folder configurations.'),
  ),
})

export type PutRetentionPolicyRequestSchema = typeof PutRetentionPolicyRequestSchema.infer

export const RegisterMailDomainResponseSchema = type({})

export type RegisterMailDomainResponseSchema = typeof RegisterMailDomainResponseSchema.infer

export const RegisterMailDomainRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('Idempotency token used when retrying requests.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe("The WorkMail organization under which you're creating the domain."),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The name of the mail domain to create in WorkMail and SES.'),
  ),
})

export type RegisterMailDomainRequestSchema = typeof RegisterMailDomainRequestSchema.infer

export const RegisterToWorkMailResponseSchema = type({})

export type RegisterToWorkMailResponseSchema = typeof RegisterToWorkMailResponseSchema.infer

export const RegisterToWorkMailRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the user, group, or resource to be updated.'),
  ),
  Email: type(EmailAddressSchema).and(
    type('unknown').describe('The email for the user, group, or resource to be updated.'),
  ),
})

export type RegisterToWorkMailRequestSchema = typeof RegisterToWorkMailRequestSchema.infer

export const EntityAlreadyRegisteredExceptionSchema = type('unknown')

export type EntityAlreadyRegisteredExceptionSchema =
  typeof EntityAlreadyRegisteredExceptionSchema.infer

export const ResetPasswordResponseSchema = type({})

export type ResetPasswordResponseSchema = typeof ResetPasswordResponseSchema.infer

export const ResetPasswordRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization that contains the user for which the password is reset.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user for whom the password is reset.'),
  ),
  Password: type(PasswordSchema).and(type('unknown').describe('The new password for the user.')),
})

export type ResetPasswordRequestSchema = typeof ResetPasswordRequestSchema.infer

export const StartMailboxExportJobResponseSchema = type({
  'JobId?': type(MailboxExportJobIdSchema).and(type('unknown').describe('The job ID.')),
})

export type StartMailboxExportJobResponseSchema = typeof StartMailboxExportJobResponseSchema.infer

export const StartMailboxExportJobRequestSchema = type({
  ClientToken: type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier associated with the organization.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
    ),
  ),
  KmsKeyArn: type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
    ),
  ),
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  S3Prefix: type(S3ObjectKeySchema).and(type('unknown').describe('The S3 bucket prefix.')),
})

export type StartMailboxExportJobRequestSchema = typeof StartMailboxExportJobRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
  Tags: type(TagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsExceptionSchema = typeof TooManyTagsExceptionSchema.infer

export const TestAvailabilityConfigurationResponseSchema = type({
  'TestPassed?': type(BooleanSchema).and(
    type('unknown').describe('Boolean indicating whether the test passed or failed.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe(
      'String containing the reason for a failed test if <code>TestPassed</code> is false.',
    ),
  ),
})

export type TestAvailabilityConfigurationResponseSchema =
  typeof TestAvailabilityConfigurationResponseSchema.infer

export const TestAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization where the availability provider will be tested.',
    ),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
    ),
  ),
  'EwsProvider?': EwsAvailabilityProviderSchema,
  'LambdaProvider?': LambdaAvailabilityProviderSchema,
})

export type TestAvailabilityConfigurationRequestSchema =
  typeof TestAvailabilityConfigurationRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAvailabilityConfigurationResponseSchema = type({})

export type UpdateAvailabilityConfigurationResponseSchema =
  typeof UpdateAvailabilityConfigurationResponseSchema.infer

export const UpdateAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain to which the provider applies the availability configuration.',
    ),
  ),
  'EwsProvider?': type(EwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
    ),
  ),
})

export type UpdateAvailabilityConfigurationRequestSchema =
  typeof UpdateAvailabilityConfigurationRequestSchema.infer

export const UpdateDefaultMailDomainResponseSchema = type({})

export type UpdateDefaultMailDomainResponseSchema =
  typeof UpdateDefaultMailDomainResponseSchema.infer

export const UpdateDefaultMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list domains.'),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain name that will become the default domain.'),
  ),
})

export type UpdateDefaultMailDomainRequestSchema = typeof UpdateDefaultMailDomainRequestSchema.infer

export const UpdateImpersonationRoleResponseSchema = type({})

export type UpdateImpersonationRoleResponseSchema =
  typeof UpdateImpersonationRoleResponseSchema.infer

export const UpdateImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization that contains the impersonation role to update.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The ID of the impersonation role to update.'),
  ),
  Name: type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The updated impersonation role name.'),
  ),
  Type: type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The updated impersonation role type.'),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The updated impersonation role description.'),
  ),
  Rules: type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The updated list of rules.'),
  ),
})

export type UpdateImpersonationRoleRequestSchema = typeof UpdateImpersonationRoleRequestSchema.infer

export const UpdateMailboxQuotaResponseSchema = type({})

export type UpdateMailboxQuotaResponseSchema = typeof UpdateMailboxQuotaResponseSchema.infer

export const UpdateMailboxQuotaRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the user for whom to update the mailbox quota.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifer for the user for whom to update the mailbox quota.'),
  ),
  MailboxQuota: type(MailboxQuotaSchema).and(
    type('unknown').describe('The updated mailbox quota, in MB, for the specified user.'),
  ),
})

export type UpdateMailboxQuotaRequestSchema = typeof UpdateMailboxQuotaRequestSchema.infer

export const UpdateMobileDeviceAccessRuleResponseSchema = type({})

export type UpdateMobileDeviceAccessRuleResponseSchema =
  typeof UpdateMobileDeviceAccessRuleResponseSchema.infer

export const UpdateMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be updated.'),
  ),
  MobileDeviceAccessRuleId: type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule to be updated.'),
  ),
  Name: type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('The updated rule name.'),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The updated rule description.'),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that the updated rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that the updated rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that the updated rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that the updated rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that the updated rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('User agents that the updated rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
    ),
  ),
})

export type UpdateMobileDeviceAccessRuleRequestSchema =
  typeof UpdateMobileDeviceAccessRuleRequestSchema.infer

export const UpdatePrimaryEmailAddressResponseSchema = type({})

export type UpdatePrimaryEmailAddressResponseSchema =
  typeof UpdatePrimaryEmailAddressResponseSchema.infer

export const UpdatePrimaryEmailAddressRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The organization that contains the user, group, or resource to update.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The user, group, or resource to update.'),
  ),
  Email: type(EmailAddressSchema).and(
    type('unknown').describe('The value of the email to be updated as primary.'),
  ),
})

export type UpdatePrimaryEmailAddressRequestSchema =
  typeof UpdatePrimaryEmailAddressRequestSchema.infer

export const UpdateResourceResponseSchema = type({})

export type UpdateResourceResponseSchema = typeof UpdateResourceResponseSchema.infer

export const UpdateResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is updated.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be updated.'),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource to be updated.'),
  ),
  'BookingOptions?': type(BookingOptionsSchema).and(
    type('unknown').describe("The resource's booking options to be updated."),
  ),
})

export type UpdateResourceRequestSchema = typeof UpdateResourceRequestSchema.infer

export const InvalidConfigurationExceptionSchema = type('unknown')

export type InvalidConfigurationExceptionSchema = typeof InvalidConfigurationExceptionSchema.infer
