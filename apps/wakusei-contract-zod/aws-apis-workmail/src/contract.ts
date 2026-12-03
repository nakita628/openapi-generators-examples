import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateDelegateToResourceRequestSchema,
  AssociateDelegateToResourceResponseSchema,
  AssociateMemberToGroupRequestSchema,
  AssociateMemberToGroupResponseSchema,
  AssumeImpersonationRoleRequestSchema,
  AssumeImpersonationRoleResponseSchema,
  CancelMailboxExportJobRequestSchema,
  CancelMailboxExportJobResponseSchema,
  CreateAliasRequestSchema,
  CreateAliasResponseSchema,
  CreateAvailabilityConfigurationRequestSchema,
  CreateAvailabilityConfigurationResponseSchema,
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  CreateImpersonationRoleRequestSchema,
  CreateImpersonationRoleResponseSchema,
  CreateMobileDeviceAccessRuleRequestSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
  CreateOrganizationRequestSchema,
  CreateOrganizationResponseSchema,
  CreateResourceRequestSchema,
  CreateResourceResponseSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  DeleteAccessControlRuleRequestSchema,
  DeleteAccessControlRuleResponseSchema,
  DeleteAliasRequestSchema,
  DeleteAliasResponseSchema,
  DeleteAvailabilityConfigurationRequestSchema,
  DeleteAvailabilityConfigurationResponseSchema,
  DeleteEmailMonitoringConfigurationRequestSchema,
  DeleteEmailMonitoringConfigurationResponseSchema,
  DeleteGroupRequestSchema,
  DeleteGroupResponseSchema,
  DeleteImpersonationRoleRequestSchema,
  DeleteImpersonationRoleResponseSchema,
  DeleteMailboxPermissionsRequestSchema,
  DeleteMailboxPermissionsResponseSchema,
  DeleteMobileDeviceAccessOverrideRequestSchema,
  DeleteMobileDeviceAccessOverrideResponseSchema,
  DeleteMobileDeviceAccessRuleRequestSchema,
  DeleteMobileDeviceAccessRuleResponseSchema,
  DeleteOrganizationRequestSchema,
  DeleteOrganizationResponseSchema,
  DeleteResourceRequestSchema,
  DeleteResourceResponseSchema,
  DeleteRetentionPolicyRequestSchema,
  DeleteRetentionPolicyResponseSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  DeregisterFromWorkMailRequestSchema,
  DeregisterFromWorkMailResponseSchema,
  DeregisterMailDomainRequestSchema,
  DeregisterMailDomainResponseSchema,
  DescribeEmailMonitoringConfigurationRequestSchema,
  DescribeEmailMonitoringConfigurationResponseSchema,
  DescribeGroupRequestSchema,
  DescribeGroupResponseSchema,
  DescribeInboundDmarcSettingsRequestSchema,
  DescribeInboundDmarcSettingsResponseSchema,
  DescribeMailboxExportJobRequestSchema,
  DescribeMailboxExportJobResponseSchema,
  DescribeOrganizationRequestSchema,
  DescribeOrganizationResponseSchema,
  DescribeResourceRequestSchema,
  DescribeResourceResponseSchema,
  DescribeUserRequestSchema,
  DescribeUserResponseSchema,
  DeviceIdSchema,
  DisassociateDelegateFromResourceRequestSchema,
  DisassociateDelegateFromResourceResponseSchema,
  DisassociateMemberFromGroupRequestSchema,
  DisassociateMemberFromGroupResponseSchema,
  EntityIdentifierSchema,
  GetAccessControlEffectRequestSchema,
  GetAccessControlEffectResponseSchema,
  GetDefaultRetentionPolicyRequestSchema,
  GetDefaultRetentionPolicyResponseSchema,
  GetImpersonationRoleEffectRequestSchema,
  GetImpersonationRoleEffectResponseSchema,
  GetImpersonationRoleRequestSchema,
  GetImpersonationRoleResponseSchema,
  GetMailDomainRequestSchema,
  GetMailDomainResponseSchema,
  GetMailboxDetailsRequestSchema,
  GetMailboxDetailsResponseSchema,
  GetMobileDeviceAccessEffectRequestSchema,
  GetMobileDeviceAccessEffectResponseSchema,
  GetMobileDeviceAccessOverrideRequestSchema,
  GetMobileDeviceAccessOverrideResponseSchema,
  ListAccessControlRulesRequestSchema,
  ListAccessControlRulesResponseSchema,
  ListAliasesResponseSchema,
  ListAvailabilityConfigurationsResponseSchema,
  ListGroupMembersResponseSchema,
  ListGroupsResponseSchema,
  ListImpersonationRolesResponseSchema,
  ListMailDomainsResponseSchema,
  ListMailboxExportJobsResponseSchema,
  ListMailboxPermissionsResponseSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  ListMobileDeviceAccessRulesRequestSchema,
  ListMobileDeviceAccessRulesResponseSchema,
  ListOrganizationsResponseSchema,
  ListResourceDelegatesResponseSchema,
  ListResourcesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListUsersResponseSchema,
  OrganizationIdSchema,
  PutAccessControlRuleRequestSchema,
  PutAccessControlRuleResponseSchema,
  PutEmailMonitoringConfigurationRequestSchema,
  PutEmailMonitoringConfigurationResponseSchema,
  PutInboundDmarcSettingsRequestSchema,
  PutInboundDmarcSettingsResponseSchema,
  PutMailboxPermissionsRequestSchema,
  PutMailboxPermissionsResponseSchema,
  PutMobileDeviceAccessOverrideRequestSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
  PutRetentionPolicyRequestSchema,
  PutRetentionPolicyResponseSchema,
  RegisterMailDomainRequestSchema,
  RegisterMailDomainResponseSchema,
  RegisterToWorkMailRequestSchema,
  RegisterToWorkMailResponseSchema,
  ResetPasswordRequestSchema,
  ResetPasswordResponseSchema,
  StartMailboxExportJobRequestSchema,
  StartMailboxExportJobResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TestAvailabilityConfigurationRequestSchema,
  TestAvailabilityConfigurationResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateAvailabilityConfigurationRequestSchema,
  UpdateAvailabilityConfigurationResponseSchema,
  UpdateDefaultMailDomainRequestSchema,
  UpdateDefaultMailDomainResponseSchema,
  UpdateImpersonationRoleRequestSchema,
  UpdateImpersonationRoleResponseSchema,
  UpdateMailboxQuotaRequestSchema,
  UpdateMailboxQuotaResponseSchema,
  UpdateMobileDeviceAccessRuleRequestSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
  UpdatePrimaryEmailAddressRequestSchema,
  UpdatePrimaryEmailAddressResponseSchema,
  UpdateResourceRequestSchema,
  UpdateResourceResponseSchema,
  WorkMailIdentifierSchema,
} from './components'

export const contract = {
  postXAmzTargetWorkMailServiceAssociateDelegateToResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
      description: "Adds a member (user or group) to the resource's set of delegates.",
      successDescription: 'Success',
    })
    .input(AssociateDelegateToResourceRequestSchema)
    .output(AssociateDelegateToResourceResponseSchema),
  postXAmzTargetWorkMailServiceAssociateMemberToGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
      description: "Adds a member (user or group) to the group's set.",
      successDescription: 'Success',
    })
    .input(AssociateMemberToGroupRequestSchema)
    .output(AssociateMemberToGroupResponseSchema),
  postXAmzTargetWorkMailServiceAssumeImpersonationRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
      description:
        'Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls.',
      successDescription: 'Success',
    })
    .input(AssumeImpersonationRoleRequestSchema)
    .output(AssumeImpersonationRoleResponseSchema),
  postXAmzTargetWorkMailServiceCancelMailboxExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
      description:
        '<p>Cancels a mailbox export job.</p> <note> <p>If the mailbox export job is near completion, it might not be possible to cancel it.</p> </note>',
      successDescription: 'Success',
    })
    .input(CancelMailboxExportJobRequestSchema)
    .output(CancelMailboxExportJobResponseSchema),
  postXAmzTargetWorkMailServiceCreateAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateAlias',
      description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
      successDescription: 'Success',
    })
    .input(CreateAliasRequestSchema)
    .output(CreateAliasResponseSchema),
  postXAmzTargetWorkMailServiceCreateAvailabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
      description:
        'Creates an <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
      successDescription: 'Success',
    })
    .input(CreateAvailabilityConfigurationRequestSchema)
    .output(CreateAvailabilityConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceCreateGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateGroup',
      description:
        'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
      successDescription: 'Success',
    })
    .input(CreateGroupRequestSchema)
    .output(CreateGroupResponseSchema),
  postXAmzTargetWorkMailServiceCreateImpersonationRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateImpersonationRole',
      description:
        '<p>Creates an impersonation role for the given WorkMail organization.</p> <p> <i>Idempotency</i> ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries also complete successfully without performing any further actions.</p>',
      successDescription: 'Success',
    })
    .input(CreateImpersonationRoleRequestSchema)
    .output(CreateImpersonationRoleResponseSchema),
  postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
      description:
        'Creates a new mobile device access rule for the specified WorkMail organization.',
      successDescription: 'Success',
    })
    .input(CreateMobileDeviceAccessRuleRequestSchema)
    .output(CreateMobileDeviceAccessRuleResponseSchema),
  postXAmzTargetWorkMailServiceCreateOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateOrganization',
      description:
        '<p>Creates a new WorkMail organization. Optionally, you can choose to associate an existing AWS Directory Service directory with your organization. If an AWS Directory Service directory ID is specified, the organization alias must match the directory alias. If you choose not to associate an existing directory with your organization, then we create a new WorkMail directory for you. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_new_organization.html">Adding an organization</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>You can associate multiple email domains with an organization, then choose your default email domain from the WorkMail console. You can also associate a domain that is managed in an Amazon Route 53 public hosted zone. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> and <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/default_domain.html">Choosing the default domain</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>Optionally, you can use a customer managed key from AWS Key Management Service (AWS KMS) to encrypt email for your organization. If you don\'t associate an AWS KMS key, WorkMail creates a default, AWS managed key for you.</p>',
      successDescription: 'Success',
    })
    .input(CreateOrganizationRequestSchema)
    .output(CreateOrganizationResponseSchema),
  postXAmzTargetWorkMailServiceCreateResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateResource',
      description: 'Creates a new WorkMail resource.',
      successDescription: 'Success',
    })
    .input(CreateResourceRequestSchema)
    .output(CreateResourceResponseSchema),
  postXAmzTargetWorkMailServiceCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.CreateUser',
      description:
        'Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
      successDescription: 'Success',
    })
    .input(CreateUserRequestSchema)
    .output(CreateUserResponseSchema),
  postXAmzTargetWorkMailServiceDeleteAccessControlRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
      description:
        '<p>Deletes an access control rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteAccessControlRuleRequestSchema)
    .output(DeleteAccessControlRuleResponseSchema),
  postXAmzTargetWorkMailServiceDeleteAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteAlias',
      description: 'Remove one or more specified aliases from a set of aliases for a given user.',
      successDescription: 'Success',
    })
    .input(DeleteAliasRequestSchema)
    .output(DeleteAliasResponseSchema),
  postXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
      description:
        'Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
      successDescription: 'Success',
    })
    .input(DeleteAvailabilityConfigurationRequestSchema)
    .output(DeleteAvailabilityConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
      description: 'Deletes the email monitoring configuration for a specified organization.',
      successDescription: 'Success',
    })
    .input(DeleteEmailMonitoringConfigurationRequestSchema)
    .output(DeleteEmailMonitoringConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteGroup',
      description: 'Deletes a group from WorkMail.',
      successDescription: 'Success',
    })
    .input(DeleteGroupRequestSchema)
    .output(DeleteGroupResponseSchema),
  postXAmzTargetWorkMailServiceDeleteImpersonationRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
      description: 'Deletes an impersonation role for the given WorkMail organization.',
      successDescription: 'Success',
    })
    .input(DeleteImpersonationRoleRequestSchema)
    .output(DeleteImpersonationRoleResponseSchema),
  postXAmzTargetWorkMailServiceDeleteMailboxPermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
      description: 'Deletes permissions granted to a member (user or group).',
      successDescription: 'Success',
    })
    .input(DeleteMailboxPermissionsRequestSchema)
    .output(DeleteMailboxPermissionsResponseSchema),
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
      description:
        '<p>Deletes the mobile device access override for the given WorkMail organization, user, and device.</p> <note> <p>Deleting already deleted and non-existing overrides does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteMobileDeviceAccessOverrideRequestSchema)
    .output(DeleteMobileDeviceAccessOverrideResponseSchema),
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
      description:
        '<p>Deletes a mobile device access rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteMobileDeviceAccessRuleRequestSchema)
    .output(DeleteMobileDeviceAccessRuleResponseSchema),
  postXAmzTargetWorkMailServiceDeleteOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteOrganization',
      description:
        'Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/remove_organization.html">Removing an organization</a> in the <i>WorkMail Administrator Guide</i>.',
      successDescription: 'Success',
    })
    .input(DeleteOrganizationRequestSchema)
    .output(DeleteOrganizationResponseSchema),
  postXAmzTargetWorkMailServiceDeleteResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteResource',
      description: 'Deletes the specified resource.',
      successDescription: 'Success',
    })
    .input(DeleteResourceRequestSchema)
    .output(DeleteResourceResponseSchema),
  postXAmzTargetWorkMailServiceDeleteRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
      description: 'Deletes the specified retention policy from the specified organization.',
      successDescription: 'Success',
    })
    .input(DeleteRetentionPolicyRequestSchema)
    .output(DeleteRetentionPolicyResponseSchema),
  postXAmzTargetWorkMailServiceDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeleteUser',
      description:
        '<p>Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be <code>DISABLED</code>. Use the <a>DescribeUser</a> action to confirm the user state.</p> <p>Deleting a user is permanent and cannot be undone. WorkMail archives user mailboxes for 30 days before they are permanently removed.</p>',
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema),
  postXAmzTargetWorkMailServiceDeregisterFromWorkMail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
      description:
        'Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is <i>Disable</i>.',
      successDescription: 'Success',
    })
    .input(DeregisterFromWorkMailRequestSchema)
    .output(DeregisterFromWorkMailResponseSchema),
  postXAmzTargetWorkMailServiceDeregisterMailDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
      description:
        'Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain.',
      successDescription: 'Success',
    })
    .input(DeregisterMailDomainRequestSchema)
    .output(DeregisterMailDomainResponseSchema),
  postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
      description:
        'Describes the current email monitoring configuration for a specified organization.',
      successDescription: 'Success',
    })
    .input(DescribeEmailMonitoringConfigurationRequestSchema)
    .output(DescribeEmailMonitoringConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceDescribeGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeGroup',
      description: 'Returns the data available for the group.',
      successDescription: 'Success',
    })
    .input(DescribeGroupRequestSchema)
    .output(DescribeGroupResponseSchema),
  postXAmzTargetWorkMailServiceDescribeInboundDmarcSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
      description: 'Lists the settings in a DMARC policy for a specified organization.',
      successDescription: 'Success',
    })
    .input(DescribeInboundDmarcSettingsRequestSchema)
    .output(DescribeInboundDmarcSettingsResponseSchema),
  postXAmzTargetWorkMailServiceDescribeMailboxExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
      description: 'Describes the current status of a mailbox export job.',
      successDescription: 'Success',
    })
    .input(DescribeMailboxExportJobRequestSchema)
    .output(DescribeMailboxExportJobResponseSchema),
  postXAmzTargetWorkMailServiceDescribeOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeOrganization',
      description:
        'Provides more information regarding a given organization based on its identifier.',
      successDescription: 'Success',
    })
    .input(DescribeOrganizationRequestSchema)
    .output(DescribeOrganizationResponseSchema),
  postXAmzTargetWorkMailServiceDescribeResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeResource',
      description: 'Returns the data available for the resource.',
      successDescription: 'Success',
    })
    .input(DescribeResourceRequestSchema)
    .output(DescribeResourceResponseSchema),
  postXAmzTargetWorkMailServiceDescribeUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DescribeUser',
      description: 'Provides information regarding the user.',
      successDescription: 'Success',
    })
    .input(DescribeUserRequestSchema)
    .output(DescribeUserResponseSchema),
  postXAmzTargetWorkMailServiceDisassociateDelegateFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
      description: "Removes a member from the resource's set of delegates.",
      successDescription: 'Success',
    })
    .input(DisassociateDelegateFromResourceRequestSchema)
    .output(DisassociateDelegateFromResourceResponseSchema),
  postXAmzTargetWorkMailServiceDisassociateMemberFromGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup',
      description: 'Removes a member from a group.',
      successDescription: 'Success',
    })
    .input(DisassociateMemberFromGroupRequestSchema)
    .output(DisassociateMemberFromGroupResponseSchema),
  postXAmzTargetWorkMailServiceGetAccessControlEffect: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetAccessControlEffect',
      description:
        "Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS.",
      successDescription: 'Success',
    })
    .input(GetAccessControlEffectRequestSchema)
    .output(GetAccessControlEffectResponseSchema),
  postXAmzTargetWorkMailServiceGetDefaultRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
      description: 'Gets the default retention policy details for the specified organization.',
      successDescription: 'Success',
    })
    .input(GetDefaultRetentionPolicyRequestSchema)
    .output(GetDefaultRetentionPolicyResponseSchema),
  postXAmzTargetWorkMailServiceGetImpersonationRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
      description: 'Gets the impersonation role details for the given WorkMail organization.',
      successDescription: 'Success',
    })
    .input(GetImpersonationRoleRequestSchema)
    .output(GetImpersonationRoleResponseSchema),
  postXAmzTargetWorkMailServiceGetImpersonationRoleEffect: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
      description: 'Tests whether the given impersonation role can impersonate a target user.',
      successDescription: 'Success',
    })
    .input(GetImpersonationRoleEffectRequestSchema)
    .output(GetImpersonationRoleEffectResponseSchema),
  postXAmzTargetWorkMailServiceGetMailDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetMailDomain',
      description:
        'Gets details for a mail domain, including domain records required to configure your domain with recommended security.',
      successDescription: 'Success',
    })
    .input(GetMailDomainRequestSchema)
    .output(GetMailDomainResponseSchema),
  postXAmzTargetWorkMailServiceGetMailboxDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
      description: "Requests a user's mailbox details for a specified organization and user.",
      successDescription: 'Success',
    })
    .input(GetMailboxDetailsRequestSchema)
    .output(GetMailboxDetailsResponseSchema),
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
      description:
        "Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes.",
      successDescription: 'Success',
    })
    .input(GetMobileDeviceAccessEffectRequestSchema)
    .output(GetMobileDeviceAccessEffectResponseSchema),
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
      description:
        'Gets the mobile device access override for the given WorkMail organization, user, and device.',
      successDescription: 'Success',
    })
    .input(GetMobileDeviceAccessOverrideRequestSchema)
    .output(GetMobileDeviceAccessOverrideResponseSchema),
  postXAmzTargetWorkMailServiceListAccessControlRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
      description: 'Lists the access control rules for the specified organization.',
      successDescription: 'Success',
    })
    .input(ListAccessControlRulesRequestSchema)
    .output(ListAccessControlRulesResponseSchema),
  postXAmzTargetWorkMailServiceListAliases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListAliases',
      description: 'Creates a paginated call to list the aliases associated with a given entity.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the entity exists.',
            }),
        ),
        EntityId: z.intersection(
          WorkMailIdentifierSchema,
          z
            .any()
            .meta({ description: 'The identifier for the entity for which to list the aliases.' }),
        ),
      }),
    )
    .output(ListAliasesResponseSchema),
  postXAmzTargetWorkMailServiceListAvailabilityConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
      description:
        "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description:
                "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
            }),
        ),
      }),
    )
    .output(ListAvailabilityConfigurationsResponseSchema),
  postXAmzTargetWorkMailServiceListGroupMembers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListGroupMembers',
      description:
        'Returns an overview of the members of a group. Users and groups can be members of a group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the group exists.',
            }),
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
      }),
    )
    .output(ListGroupMembersResponseSchema),
  postXAmzTargetWorkMailServiceListGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListGroups',
      description: "Returns summaries of the organization's groups.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the groups exist.',
            }),
        ),
      }),
    )
    .output(ListGroupsResponseSchema),
  postXAmzTargetWorkMailServiceListImpersonationRoles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
      description: 'Lists all the impersonation roles for the given WorkMail organization.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description:
                'The WorkMail organization to which the listed impersonation roles belong.',
            }),
        ),
      }),
    )
    .output(ListImpersonationRolesResponseSchema),
  postXAmzTargetWorkMailServiceListMailDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListMailDomains',
      description: 'Lists the mail domains in a given WorkMail organization.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
        ),
      }),
    )
    .output(ListMailDomainsResponseSchema),
  postXAmzTargetWorkMailServiceListMailboxExportJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
      description:
        'Lists the mailbox export jobs started for the specified organization within the last seven days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z.any().meta({ description: 'The organization ID.' }),
        ),
      }),
    )
    .output(ListMailboxExportJobsResponseSchema),
  postXAmzTargetWorkMailServiceListMailboxPermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
      description:
        'Lists the mailbox permissions associated with a user, group, or resource mailbox.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      }),
    )
    .output(ListMailboxPermissionsResponseSchema),
  postXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
      description:
        'Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
            z
              .any()
              .meta({ description: 'The mobile device to which the access override applies.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMobileDeviceAccessOverridesResponseSchema),
  postXAmzTargetWorkMailServiceListMobileDeviceAccessRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
      description: 'Lists the mobile device access rules for the specified WorkMail organization.',
      successDescription: 'Success',
    })
    .input(ListMobileDeviceAccessRulesRequestSchema)
    .output(ListMobileDeviceAccessRulesResponseSchema),
  postXAmzTargetWorkMailServiceListOrganizations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListOrganizations',
      description: "Returns summaries of the customer's organizations.",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListOrganizationsResponseSchema),
  postXAmzTargetWorkMailServiceListResourceDelegates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListResourceDelegates',
      description:
        'Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
          z
            .any()
            .meta({ description: 'The identifier for the resource whose delegates are listed.' }),
        ),
      }),
    )
    .output(ListResourceDelegatesResponseSchema),
  postXAmzTargetWorkMailServiceListResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListResources',
      description: "Returns summaries of the organization's resources.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the resources exist.',
            }),
        ),
      }),
    )
    .output(ListResourcesResponseSchema),
  postXAmzTargetWorkMailServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListTagsForResource',
      description: 'Lists the tags applied to an WorkMail organization resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetWorkMailServiceListUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ListUsers',
      description: "Returns summaries of the organization's users.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the users exist.',
            }),
        ),
      }),
    )
    .output(ListUsersResponseSchema),
  postXAmzTargetWorkMailServicePutAccessControlRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutAccessControlRule',
      description:
        'Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule.',
      successDescription: 'Success',
    })
    .input(PutAccessControlRuleRequestSchema)
    .output(PutAccessControlRuleResponseSchema),
  postXAmzTargetWorkMailServicePutEmailMonitoringConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
      description:
        'Creates or updates the email monitoring configuration for a specified organization.',
      successDescription: 'Success',
    })
    .input(PutEmailMonitoringConfigurationRequestSchema)
    .output(PutEmailMonitoringConfigurationResponseSchema),
  postXAmzTargetWorkMailServicePutInboundDmarcSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
      description: 'Enables or disables a DMARC policy for a given organization.',
      successDescription: 'Success',
    })
    .input(PutInboundDmarcSettingsRequestSchema)
    .output(PutInboundDmarcSettingsResponseSchema),
  postXAmzTargetWorkMailServicePutMailboxPermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
      description:
        'Sets permissions for a user, group, or resource. This replaces any pre-existing permissions.',
      successDescription: 'Success',
    })
    .input(PutMailboxPermissionsRequestSchema)
    .output(PutMailboxPermissionsResponseSchema),
  postXAmzTargetWorkMailServicePutMobileDeviceAccessOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
      description:
        'Creates or updates a mobile device access override for the given WorkMail organization, user, and device.',
      successDescription: 'Success',
    })
    .input(PutMobileDeviceAccessOverrideRequestSchema)
    .output(PutMobileDeviceAccessOverrideResponseSchema),
  postXAmzTargetWorkMailServicePutRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
      description: 'Puts a retention policy to the specified organization.',
      successDescription: 'Success',
    })
    .input(PutRetentionPolicyRequestSchema)
    .output(PutRetentionPolicyResponseSchema),
  postXAmzTargetWorkMailServiceRegisterMailDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
      description:
        "Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails.",
      successDescription: 'Success',
    })
    .input(RegisterMailDomainRequestSchema)
    .output(RegisterMailDomainResponseSchema),
  postXAmzTargetWorkMailServiceRegisterToWorkMail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.RegisterToWorkMail',
      description:
        '<p>Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see <a href="https://aws.amazon.com/workmail/pricing">Pricing</a>. The equivalent console functionality for this operation is <i>Enable</i>.</p> <p>Users can either be created by calling the <a>CreateUser</a> API operation or they can be synchronized from your directory. For more information, see <a>DeregisterFromWorkMail</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterToWorkMailRequestSchema)
    .output(RegisterToWorkMailResponseSchema),
  postXAmzTargetWorkMailServiceResetPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.ResetPassword',
      description: 'Allows the administrator to reset the password for a user.',
      successDescription: 'Success',
    })
    .input(ResetPasswordRequestSchema)
    .output(ResetPasswordResponseSchema),
  postXAmzTargetWorkMailServiceStartMailboxExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
      description:
        'Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/mail-export.html">Exporting mailbox content</a> in the <i>WorkMail Administrator Guide</i>.',
      successDescription: 'Success',
    })
    .input(StartMailboxExportJobRequestSchema)
    .output(StartMailboxExportJobResponseSchema),
  postXAmzTargetWorkMailServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.TagResource',
      description: 'Applies the specified tags to the specified WorkMailorganization resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetWorkMailServiceTestAvailabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
      description:
        '<p>Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a <code>SourceArn</code> or <code>SourceAccount</code> header.</p> <note> <p>The request must contain either one provider definition (<code>EwsProvider</code> or <code>LambdaProvider</code>) or the <code>DomainName</code> parameter. If the <code>DomainName</code> parameter is provided, the configuration stored under the <code>DomainName</code> will be tested.</p> </note>',
      successDescription: 'Success',
    })
    .input(TestAvailabilityConfigurationRequestSchema)
    .output(TestAvailabilityConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UntagResource',
      description: 'Untags the specified tags from the specified WorkMail organization resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
      description:
        'Updates an existing <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
      successDescription: 'Success',
    })
    .input(UpdateAvailabilityConfigurationRequestSchema)
    .output(UpdateAvailabilityConfigurationResponseSchema),
  postXAmzTargetWorkMailServiceUpdateDefaultMailDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
      description:
        'Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.',
      successDescription: 'Success',
    })
    .input(UpdateDefaultMailDomainRequestSchema)
    .output(UpdateDefaultMailDomainResponseSchema),
  postXAmzTargetWorkMailServiceUpdateImpersonationRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
      description: 'Updates an impersonation role for the given WorkMail organization.',
      successDescription: 'Success',
    })
    .input(UpdateImpersonationRoleRequestSchema)
    .output(UpdateImpersonationRoleResponseSchema),
  postXAmzTargetWorkMailServiceUpdateMailboxQuota: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
      description: "Updates a user's current mailbox quota for a specified organization and user.",
      successDescription: 'Success',
    })
    .input(UpdateMailboxQuotaRequestSchema)
    .output(UpdateMailboxQuotaResponseSchema),
  postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
      description: 'Updates a mobile device access rule for the specified WorkMail organization.',
      successDescription: 'Success',
    })
    .input(UpdateMobileDeviceAccessRuleRequestSchema)
    .output(UpdateMobileDeviceAccessRuleResponseSchema),
  postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
      description:
        'Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary.',
      successDescription: 'Success',
    })
    .input(UpdatePrimaryEmailAddressRequestSchema)
    .output(UpdatePrimaryEmailAddressResponseSchema),
  postXAmzTargetWorkMailServiceUpdateResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkMailService.UpdateResource',
      description:
        'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
      successDescription: 'Success',
    })
    .input(UpdateResourceRequestSchema)
    .output(UpdateResourceResponseSchema),
}
