import { initTRPC } from '@trpc/server'
import { XAmzTargetWorkMailServiceAssociateDelegateToResourceRouter } from './x-amz-target-work-mail-service-associate-delegate-to-resource'
import { XAmzTargetWorkMailServiceAssociateMemberToGroupRouter } from './x-amz-target-work-mail-service-associate-member-to-group'
import { XAmzTargetWorkMailServiceAssumeImpersonationRoleRouter } from './x-amz-target-work-mail-service-assume-impersonation-role'
import { XAmzTargetWorkMailServiceCancelMailboxExportJobRouter } from './x-amz-target-work-mail-service-cancel-mailbox-export-job'
import { XAmzTargetWorkMailServiceCreateAliasRouter } from './x-amz-target-work-mail-service-create-alias'
import { XAmzTargetWorkMailServiceCreateAvailabilityConfigurationRouter } from './x-amz-target-work-mail-service-create-availability-configuration'
import { XAmzTargetWorkMailServiceCreateGroupRouter } from './x-amz-target-work-mail-service-create-group'
import { XAmzTargetWorkMailServiceCreateImpersonationRoleRouter } from './x-amz-target-work-mail-service-create-impersonation-role'
import { XAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleRouter } from './x-amz-target-work-mail-service-create-mobile-device-access-rule'
import { XAmzTargetWorkMailServiceCreateOrganizationRouter } from './x-amz-target-work-mail-service-create-organization'
import { XAmzTargetWorkMailServiceCreateResourceRouter } from './x-amz-target-work-mail-service-create-resource'
import { XAmzTargetWorkMailServiceCreateUserRouter } from './x-amz-target-work-mail-service-create-user'
import { XAmzTargetWorkMailServiceDeleteAccessControlRuleRouter } from './x-amz-target-work-mail-service-delete-access-control-rule'
import { XAmzTargetWorkMailServiceDeleteAliasRouter } from './x-amz-target-work-mail-service-delete-alias'
import { XAmzTargetWorkMailServiceDeleteAvailabilityConfigurationRouter } from './x-amz-target-work-mail-service-delete-availability-configuration'
import { XAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationRouter } from './x-amz-target-work-mail-service-delete-email-monitoring-configuration'
import { XAmzTargetWorkMailServiceDeleteGroupRouter } from './x-amz-target-work-mail-service-delete-group'
import { XAmzTargetWorkMailServiceDeleteImpersonationRoleRouter } from './x-amz-target-work-mail-service-delete-impersonation-role'
import { XAmzTargetWorkMailServiceDeleteMailboxPermissionsRouter } from './x-amz-target-work-mail-service-delete-mailbox-permissions'
import { XAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideRouter } from './x-amz-target-work-mail-service-delete-mobile-device-access-override'
import { XAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleRouter } from './x-amz-target-work-mail-service-delete-mobile-device-access-rule'
import { XAmzTargetWorkMailServiceDeleteOrganizationRouter } from './x-amz-target-work-mail-service-delete-organization'
import { XAmzTargetWorkMailServiceDeleteResourceRouter } from './x-amz-target-work-mail-service-delete-resource'
import { XAmzTargetWorkMailServiceDeleteRetentionPolicyRouter } from './x-amz-target-work-mail-service-delete-retention-policy'
import { XAmzTargetWorkMailServiceDeleteUserRouter } from './x-amz-target-work-mail-service-delete-user'
import { XAmzTargetWorkMailServiceDeregisterFromWorkMailRouter } from './x-amz-target-work-mail-service-deregister-from-work-mail'
import { XAmzTargetWorkMailServiceDeregisterMailDomainRouter } from './x-amz-target-work-mail-service-deregister-mail-domain'
import { XAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationRouter } from './x-amz-target-work-mail-service-describe-email-monitoring-configuration'
import { XAmzTargetWorkMailServiceDescribeGroupRouter } from './x-amz-target-work-mail-service-describe-group'
import { XAmzTargetWorkMailServiceDescribeInboundDmarcSettingsRouter } from './x-amz-target-work-mail-service-describe-inbound-dmarc-settings'
import { XAmzTargetWorkMailServiceDescribeMailboxExportJobRouter } from './x-amz-target-work-mail-service-describe-mailbox-export-job'
import { XAmzTargetWorkMailServiceDescribeOrganizationRouter } from './x-amz-target-work-mail-service-describe-organization'
import { XAmzTargetWorkMailServiceDescribeResourceRouter } from './x-amz-target-work-mail-service-describe-resource'
import { XAmzTargetWorkMailServiceDescribeUserRouter } from './x-amz-target-work-mail-service-describe-user'
import { XAmzTargetWorkMailServiceDisassociateDelegateFromResourceRouter } from './x-amz-target-work-mail-service-disassociate-delegate-from-resource'
import { XAmzTargetWorkMailServiceDisassociateMemberFromGroupRouter } from './x-amz-target-work-mail-service-disassociate-member-from-group'
import { XAmzTargetWorkMailServiceGetAccessControlEffectRouter } from './x-amz-target-work-mail-service-get-access-control-effect'
import { XAmzTargetWorkMailServiceGetDefaultRetentionPolicyRouter } from './x-amz-target-work-mail-service-get-default-retention-policy'
import { XAmzTargetWorkMailServiceGetImpersonationRoleRouter } from './x-amz-target-work-mail-service-get-impersonation-role'
import { XAmzTargetWorkMailServiceGetImpersonationRoleEffectRouter } from './x-amz-target-work-mail-service-get-impersonation-role-effect'
import { XAmzTargetWorkMailServiceGetMailDomainRouter } from './x-amz-target-work-mail-service-get-mail-domain'
import { XAmzTargetWorkMailServiceGetMailboxDetailsRouter } from './x-amz-target-work-mail-service-get-mailbox-details'
import { XAmzTargetWorkMailServiceGetMobileDeviceAccessEffectRouter } from './x-amz-target-work-mail-service-get-mobile-device-access-effect'
import { XAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideRouter } from './x-amz-target-work-mail-service-get-mobile-device-access-override'
import { XAmzTargetWorkMailServiceListAccessControlRulesRouter } from './x-amz-target-work-mail-service-list-access-control-rules'
import { XAmzTargetWorkMailServiceListAliasesRouter } from './x-amz-target-work-mail-service-list-aliases'
import { XAmzTargetWorkMailServiceListAvailabilityConfigurationsRouter } from './x-amz-target-work-mail-service-list-availability-configurations'
import { XAmzTargetWorkMailServiceListGroupMembersRouter } from './x-amz-target-work-mail-service-list-group-members'
import { XAmzTargetWorkMailServiceListGroupsRouter } from './x-amz-target-work-mail-service-list-groups'
import { XAmzTargetWorkMailServiceListImpersonationRolesRouter } from './x-amz-target-work-mail-service-list-impersonation-roles'
import { XAmzTargetWorkMailServiceListMailDomainsRouter } from './x-amz-target-work-mail-service-list-mail-domains'
import { XAmzTargetWorkMailServiceListMailboxExportJobsRouter } from './x-amz-target-work-mail-service-list-mailbox-export-jobs'
import { XAmzTargetWorkMailServiceListMailboxPermissionsRouter } from './x-amz-target-work-mail-service-list-mailbox-permissions'
import { XAmzTargetWorkMailServiceListMobileDeviceAccessOverridesRouter } from './x-amz-target-work-mail-service-list-mobile-device-access-overrides'
import { XAmzTargetWorkMailServiceListMobileDeviceAccessRulesRouter } from './x-amz-target-work-mail-service-list-mobile-device-access-rules'
import { XAmzTargetWorkMailServiceListOrganizationsRouter } from './x-amz-target-work-mail-service-list-organizations'
import { XAmzTargetWorkMailServiceListResourceDelegatesRouter } from './x-amz-target-work-mail-service-list-resource-delegates'
import { XAmzTargetWorkMailServiceListResourcesRouter } from './x-amz-target-work-mail-service-list-resources'
import { XAmzTargetWorkMailServiceListTagsForResourceRouter } from './x-amz-target-work-mail-service-list-tags-for-resource'
import { XAmzTargetWorkMailServiceListUsersRouter } from './x-amz-target-work-mail-service-list-users'
import { XAmzTargetWorkMailServicePutAccessControlRuleRouter } from './x-amz-target-work-mail-service-put-access-control-rule'
import { XAmzTargetWorkMailServicePutEmailMonitoringConfigurationRouter } from './x-amz-target-work-mail-service-put-email-monitoring-configuration'
import { XAmzTargetWorkMailServicePutInboundDmarcSettingsRouter } from './x-amz-target-work-mail-service-put-inbound-dmarc-settings'
import { XAmzTargetWorkMailServicePutMailboxPermissionsRouter } from './x-amz-target-work-mail-service-put-mailbox-permissions'
import { XAmzTargetWorkMailServicePutMobileDeviceAccessOverrideRouter } from './x-amz-target-work-mail-service-put-mobile-device-access-override'
import { XAmzTargetWorkMailServicePutRetentionPolicyRouter } from './x-amz-target-work-mail-service-put-retention-policy'
import { XAmzTargetWorkMailServiceRegisterMailDomainRouter } from './x-amz-target-work-mail-service-register-mail-domain'
import { XAmzTargetWorkMailServiceRegisterToWorkMailRouter } from './x-amz-target-work-mail-service-register-to-work-mail'
import { XAmzTargetWorkMailServiceResetPasswordRouter } from './x-amz-target-work-mail-service-reset-password'
import { XAmzTargetWorkMailServiceStartMailboxExportJobRouter } from './x-amz-target-work-mail-service-start-mailbox-export-job'
import { XAmzTargetWorkMailServiceTagResourceRouter } from './x-amz-target-work-mail-service-tag-resource'
import { XAmzTargetWorkMailServiceTestAvailabilityConfigurationRouter } from './x-amz-target-work-mail-service-test-availability-configuration'
import { XAmzTargetWorkMailServiceUntagResourceRouter } from './x-amz-target-work-mail-service-untag-resource'
import { XAmzTargetWorkMailServiceUpdateAvailabilityConfigurationRouter } from './x-amz-target-work-mail-service-update-availability-configuration'
import { XAmzTargetWorkMailServiceUpdateDefaultMailDomainRouter } from './x-amz-target-work-mail-service-update-default-mail-domain'
import { XAmzTargetWorkMailServiceUpdateImpersonationRoleRouter } from './x-amz-target-work-mail-service-update-impersonation-role'
import { XAmzTargetWorkMailServiceUpdateMailboxQuotaRouter } from './x-amz-target-work-mail-service-update-mailbox-quota'
import { XAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleRouter } from './x-amz-target-work-mail-service-update-mobile-device-access-rule'
import { XAmzTargetWorkMailServiceUpdatePrimaryEmailAddressRouter } from './x-amz-target-work-mail-service-update-primary-email-address'
import { XAmzTargetWorkMailServiceUpdateResourceRouter } from './x-amz-target-work-mail-service-update-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetWorkMailServiceAssociateDelegateToResource:
    XAmzTargetWorkMailServiceAssociateDelegateToResourceRouter,
  XAmzTargetWorkMailServiceAssociateMemberToGroup:
    XAmzTargetWorkMailServiceAssociateMemberToGroupRouter,
  XAmzTargetWorkMailServiceAssumeImpersonationRole:
    XAmzTargetWorkMailServiceAssumeImpersonationRoleRouter,
  XAmzTargetWorkMailServiceCancelMailboxExportJob:
    XAmzTargetWorkMailServiceCancelMailboxExportJobRouter,
  XAmzTargetWorkMailServiceCreateAlias: XAmzTargetWorkMailServiceCreateAliasRouter,
  XAmzTargetWorkMailServiceCreateAvailabilityConfiguration:
    XAmzTargetWorkMailServiceCreateAvailabilityConfigurationRouter,
  XAmzTargetWorkMailServiceCreateGroup: XAmzTargetWorkMailServiceCreateGroupRouter,
  XAmzTargetWorkMailServiceCreateImpersonationRole:
    XAmzTargetWorkMailServiceCreateImpersonationRoleRouter,
  XAmzTargetWorkMailServiceCreateMobileDeviceAccessRule:
    XAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleRouter,
  XAmzTargetWorkMailServiceCreateOrganization: XAmzTargetWorkMailServiceCreateOrganizationRouter,
  XAmzTargetWorkMailServiceCreateResource: XAmzTargetWorkMailServiceCreateResourceRouter,
  XAmzTargetWorkMailServiceCreateUser: XAmzTargetWorkMailServiceCreateUserRouter,
  XAmzTargetWorkMailServiceDeleteAccessControlRule:
    XAmzTargetWorkMailServiceDeleteAccessControlRuleRouter,
  XAmzTargetWorkMailServiceDeleteAlias: XAmzTargetWorkMailServiceDeleteAliasRouter,
  XAmzTargetWorkMailServiceDeleteAvailabilityConfiguration:
    XAmzTargetWorkMailServiceDeleteAvailabilityConfigurationRouter,
  XAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration:
    XAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationRouter,
  XAmzTargetWorkMailServiceDeleteGroup: XAmzTargetWorkMailServiceDeleteGroupRouter,
  XAmzTargetWorkMailServiceDeleteImpersonationRole:
    XAmzTargetWorkMailServiceDeleteImpersonationRoleRouter,
  XAmzTargetWorkMailServiceDeleteMailboxPermissions:
    XAmzTargetWorkMailServiceDeleteMailboxPermissionsRouter,
  XAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride:
    XAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideRouter,
  XAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule:
    XAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleRouter,
  XAmzTargetWorkMailServiceDeleteOrganization: XAmzTargetWorkMailServiceDeleteOrganizationRouter,
  XAmzTargetWorkMailServiceDeleteResource: XAmzTargetWorkMailServiceDeleteResourceRouter,
  XAmzTargetWorkMailServiceDeleteRetentionPolicy:
    XAmzTargetWorkMailServiceDeleteRetentionPolicyRouter,
  XAmzTargetWorkMailServiceDeleteUser: XAmzTargetWorkMailServiceDeleteUserRouter,
  XAmzTargetWorkMailServiceDeregisterFromWorkMail:
    XAmzTargetWorkMailServiceDeregisterFromWorkMailRouter,
  XAmzTargetWorkMailServiceDeregisterMailDomain:
    XAmzTargetWorkMailServiceDeregisterMailDomainRouter,
  XAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration:
    XAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationRouter,
  XAmzTargetWorkMailServiceDescribeGroup: XAmzTargetWorkMailServiceDescribeGroupRouter,
  XAmzTargetWorkMailServiceDescribeInboundDmarcSettings:
    XAmzTargetWorkMailServiceDescribeInboundDmarcSettingsRouter,
  XAmzTargetWorkMailServiceDescribeMailboxExportJob:
    XAmzTargetWorkMailServiceDescribeMailboxExportJobRouter,
  XAmzTargetWorkMailServiceDescribeOrganization:
    XAmzTargetWorkMailServiceDescribeOrganizationRouter,
  XAmzTargetWorkMailServiceDescribeResource: XAmzTargetWorkMailServiceDescribeResourceRouter,
  XAmzTargetWorkMailServiceDescribeUser: XAmzTargetWorkMailServiceDescribeUserRouter,
  XAmzTargetWorkMailServiceDisassociateDelegateFromResource:
    XAmzTargetWorkMailServiceDisassociateDelegateFromResourceRouter,
  XAmzTargetWorkMailServiceDisassociateMemberFromGroup:
    XAmzTargetWorkMailServiceDisassociateMemberFromGroupRouter,
  XAmzTargetWorkMailServiceGetAccessControlEffect:
    XAmzTargetWorkMailServiceGetAccessControlEffectRouter,
  XAmzTargetWorkMailServiceGetDefaultRetentionPolicy:
    XAmzTargetWorkMailServiceGetDefaultRetentionPolicyRouter,
  XAmzTargetWorkMailServiceGetImpersonationRole:
    XAmzTargetWorkMailServiceGetImpersonationRoleRouter,
  XAmzTargetWorkMailServiceGetImpersonationRoleEffect:
    XAmzTargetWorkMailServiceGetImpersonationRoleEffectRouter,
  XAmzTargetWorkMailServiceGetMailDomain: XAmzTargetWorkMailServiceGetMailDomainRouter,
  XAmzTargetWorkMailServiceGetMailboxDetails: XAmzTargetWorkMailServiceGetMailboxDetailsRouter,
  XAmzTargetWorkMailServiceGetMobileDeviceAccessEffect:
    XAmzTargetWorkMailServiceGetMobileDeviceAccessEffectRouter,
  XAmzTargetWorkMailServiceGetMobileDeviceAccessOverride:
    XAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideRouter,
  XAmzTargetWorkMailServiceListAccessControlRules:
    XAmzTargetWorkMailServiceListAccessControlRulesRouter,
  XAmzTargetWorkMailServiceListAliases: XAmzTargetWorkMailServiceListAliasesRouter,
  XAmzTargetWorkMailServiceListAvailabilityConfigurations:
    XAmzTargetWorkMailServiceListAvailabilityConfigurationsRouter,
  XAmzTargetWorkMailServiceListGroupMembers: XAmzTargetWorkMailServiceListGroupMembersRouter,
  XAmzTargetWorkMailServiceListGroups: XAmzTargetWorkMailServiceListGroupsRouter,
  XAmzTargetWorkMailServiceListImpersonationRoles:
    XAmzTargetWorkMailServiceListImpersonationRolesRouter,
  XAmzTargetWorkMailServiceListMailDomains: XAmzTargetWorkMailServiceListMailDomainsRouter,
  XAmzTargetWorkMailServiceListMailboxExportJobs:
    XAmzTargetWorkMailServiceListMailboxExportJobsRouter,
  XAmzTargetWorkMailServiceListMailboxPermissions:
    XAmzTargetWorkMailServiceListMailboxPermissionsRouter,
  XAmzTargetWorkMailServiceListMobileDeviceAccessOverrides:
    XAmzTargetWorkMailServiceListMobileDeviceAccessOverridesRouter,
  XAmzTargetWorkMailServiceListMobileDeviceAccessRules:
    XAmzTargetWorkMailServiceListMobileDeviceAccessRulesRouter,
  XAmzTargetWorkMailServiceListOrganizations: XAmzTargetWorkMailServiceListOrganizationsRouter,
  XAmzTargetWorkMailServiceListResourceDelegates:
    XAmzTargetWorkMailServiceListResourceDelegatesRouter,
  XAmzTargetWorkMailServiceListResources: XAmzTargetWorkMailServiceListResourcesRouter,
  XAmzTargetWorkMailServiceListTagsForResource: XAmzTargetWorkMailServiceListTagsForResourceRouter,
  XAmzTargetWorkMailServiceListUsers: XAmzTargetWorkMailServiceListUsersRouter,
  XAmzTargetWorkMailServicePutAccessControlRule:
    XAmzTargetWorkMailServicePutAccessControlRuleRouter,
  XAmzTargetWorkMailServicePutEmailMonitoringConfiguration:
    XAmzTargetWorkMailServicePutEmailMonitoringConfigurationRouter,
  XAmzTargetWorkMailServicePutInboundDmarcSettings:
    XAmzTargetWorkMailServicePutInboundDmarcSettingsRouter,
  XAmzTargetWorkMailServicePutMailboxPermissions:
    XAmzTargetWorkMailServicePutMailboxPermissionsRouter,
  XAmzTargetWorkMailServicePutMobileDeviceAccessOverride:
    XAmzTargetWorkMailServicePutMobileDeviceAccessOverrideRouter,
  XAmzTargetWorkMailServicePutRetentionPolicy: XAmzTargetWorkMailServicePutRetentionPolicyRouter,
  XAmzTargetWorkMailServiceRegisterMailDomain: XAmzTargetWorkMailServiceRegisterMailDomainRouter,
  XAmzTargetWorkMailServiceRegisterToWorkMail: XAmzTargetWorkMailServiceRegisterToWorkMailRouter,
  XAmzTargetWorkMailServiceResetPassword: XAmzTargetWorkMailServiceResetPasswordRouter,
  XAmzTargetWorkMailServiceStartMailboxExportJob:
    XAmzTargetWorkMailServiceStartMailboxExportJobRouter,
  XAmzTargetWorkMailServiceTagResource: XAmzTargetWorkMailServiceTagResourceRouter,
  XAmzTargetWorkMailServiceTestAvailabilityConfiguration:
    XAmzTargetWorkMailServiceTestAvailabilityConfigurationRouter,
  XAmzTargetWorkMailServiceUntagResource: XAmzTargetWorkMailServiceUntagResourceRouter,
  XAmzTargetWorkMailServiceUpdateAvailabilityConfiguration:
    XAmzTargetWorkMailServiceUpdateAvailabilityConfigurationRouter,
  XAmzTargetWorkMailServiceUpdateDefaultMailDomain:
    XAmzTargetWorkMailServiceUpdateDefaultMailDomainRouter,
  XAmzTargetWorkMailServiceUpdateImpersonationRole:
    XAmzTargetWorkMailServiceUpdateImpersonationRoleRouter,
  XAmzTargetWorkMailServiceUpdateMailboxQuota: XAmzTargetWorkMailServiceUpdateMailboxQuotaRouter,
  XAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule:
    XAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleRouter,
  XAmzTargetWorkMailServiceUpdatePrimaryEmailAddress:
    XAmzTargetWorkMailServiceUpdatePrimaryEmailAddressRouter,
  XAmzTargetWorkMailServiceUpdateResource: XAmzTargetWorkMailServiceUpdateResourceRouter,
})
