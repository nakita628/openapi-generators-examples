import { initTRPC } from '@trpc/server'
import { ActionAddClientIDToOpenIDConnectProviderRouter } from './action-add-client-id-to-open-id-connect-provider'
import { ActionAddRoleToInstanceProfileRouter } from './action-add-role-to-instance-profile'
import { ActionAddUserToGroupRouter } from './action-add-user-to-group'
import { ActionAttachGroupPolicyRouter } from './action-attach-group-policy'
import { ActionAttachRolePolicyRouter } from './action-attach-role-policy'
import { ActionAttachUserPolicyRouter } from './action-attach-user-policy'
import { ActionChangePasswordRouter } from './action-change-password'
import { ActionCreateAccessKeyRouter } from './action-create-access-key'
import { ActionCreateAccountAliasRouter } from './action-create-account-alias'
import { ActionCreateGroupRouter } from './action-create-group'
import { ActionCreateInstanceProfileRouter } from './action-create-instance-profile'
import { ActionCreateLoginProfileRouter } from './action-create-login-profile'
import { ActionCreateOpenIDConnectProviderRouter } from './action-create-open-id-connect-provider'
import { ActionCreatePolicyRouter } from './action-create-policy'
import { ActionCreatePolicyVersionRouter } from './action-create-policy-version'
import { ActionCreateRoleRouter } from './action-create-role'
import { ActionCreateSAMLProviderRouter } from './action-create-saml-provider'
import { ActionCreateServiceLinkedRoleRouter } from './action-create-service-linked-role'
import { ActionCreateServiceSpecificCredentialRouter } from './action-create-service-specific-credential'
import { ActionCreateUserRouter } from './action-create-user'
import { ActionCreateVirtualMFADeviceRouter } from './action-create-virtual-mfa-device'
import { ActionDeactivateMFADeviceRouter } from './action-deactivate-mfa-device'
import { ActionDeleteAccessKeyRouter } from './action-delete-access-key'
import { ActionDeleteAccountAliasRouter } from './action-delete-account-alias'
import { ActionDeleteAccountPasswordPolicyRouter } from './action-delete-account-password-policy'
import { ActionDeleteGroupRouter } from './action-delete-group'
import { ActionDeleteGroupPolicyRouter } from './action-delete-group-policy'
import { ActionDeleteInstanceProfileRouter } from './action-delete-instance-profile'
import { ActionDeleteLoginProfileRouter } from './action-delete-login-profile'
import { ActionDeleteOpenIDConnectProviderRouter } from './action-delete-open-id-connect-provider'
import { ActionDeletePolicyRouter } from './action-delete-policy'
import { ActionDeletePolicyVersionRouter } from './action-delete-policy-version'
import { ActionDeleteRoleRouter } from './action-delete-role'
import { ActionDeleteRolePermissionsBoundaryRouter } from './action-delete-role-permissions-boundary'
import { ActionDeleteRolePolicyRouter } from './action-delete-role-policy'
import { ActionDeleteSAMLProviderRouter } from './action-delete-saml-provider'
import { ActionDeleteSSHPublicKeyRouter } from './action-delete-ssh-public-key'
import { ActionDeleteServerCertificateRouter } from './action-delete-server-certificate'
import { ActionDeleteServiceLinkedRoleRouter } from './action-delete-service-linked-role'
import { ActionDeleteServiceSpecificCredentialRouter } from './action-delete-service-specific-credential'
import { ActionDeleteSigningCertificateRouter } from './action-delete-signing-certificate'
import { ActionDeleteUserRouter } from './action-delete-user'
import { ActionDeleteUserPermissionsBoundaryRouter } from './action-delete-user-permissions-boundary'
import { ActionDeleteUserPolicyRouter } from './action-delete-user-policy'
import { ActionDeleteVirtualMFADeviceRouter } from './action-delete-virtual-mfa-device'
import { ActionDetachGroupPolicyRouter } from './action-detach-group-policy'
import { ActionDetachRolePolicyRouter } from './action-detach-role-policy'
import { ActionDetachUserPolicyRouter } from './action-detach-user-policy'
import { ActionEnableMFADeviceRouter } from './action-enable-mfa-device'
import { ActionGenerateCredentialReportRouter } from './action-generate-credential-report'
import { ActionGenerateOrganizationsAccessReportRouter } from './action-generate-organizations-access-report'
import { ActionGenerateServiceLastAccessedDetailsRouter } from './action-generate-service-last-accessed-details'
import { ActionGetAccessKeyLastUsedRouter } from './action-get-access-key-last-used'
import { ActionGetAccountAuthorizationDetailsRouter } from './action-get-account-authorization-details'
import { ActionGetAccountPasswordPolicyRouter } from './action-get-account-password-policy'
import { ActionGetAccountSummaryRouter } from './action-get-account-summary'
import { ActionGetContextKeysForCustomPolicyRouter } from './action-get-context-keys-for-custom-policy'
import { ActionGetContextKeysForPrincipalPolicyRouter } from './action-get-context-keys-for-principal-policy'
import { ActionGetCredentialReportRouter } from './action-get-credential-report'
import { ActionGetGroupRouter } from './action-get-group'
import { ActionGetGroupPolicyRouter } from './action-get-group-policy'
import { ActionGetInstanceProfileRouter } from './action-get-instance-profile'
import { ActionGetLoginProfileRouter } from './action-get-login-profile'
import { ActionGetMFADeviceRouter } from './action-get-mfa-device'
import { ActionGetOpenIDConnectProviderRouter } from './action-get-open-id-connect-provider'
import { ActionGetOrganizationsAccessReportRouter } from './action-get-organizations-access-report'
import { ActionGetPolicyRouter } from './action-get-policy'
import { ActionGetPolicyVersionRouter } from './action-get-policy-version'
import { ActionGetRoleRouter } from './action-get-role'
import { ActionGetRolePolicyRouter } from './action-get-role-policy'
import { ActionGetSAMLProviderRouter } from './action-get-saml-provider'
import { ActionGetSSHPublicKeyRouter } from './action-get-ssh-public-key'
import { ActionGetServerCertificateRouter } from './action-get-server-certificate'
import { ActionGetServiceLastAccessedDetailsRouter } from './action-get-service-last-accessed-details'
import { ActionGetServiceLastAccessedDetailsWithEntitiesRouter } from './action-get-service-last-accessed-details-with-entities'
import { ActionGetServiceLinkedRoleDeletionStatusRouter } from './action-get-service-linked-role-deletion-status'
import { ActionGetUserRouter } from './action-get-user'
import { ActionGetUserPolicyRouter } from './action-get-user-policy'
import { ActionListAccessKeysRouter } from './action-list-access-keys'
import { ActionListAccountAliasesRouter } from './action-list-account-aliases'
import { ActionListAttachedGroupPoliciesRouter } from './action-list-attached-group-policies'
import { ActionListAttachedRolePoliciesRouter } from './action-list-attached-role-policies'
import { ActionListAttachedUserPoliciesRouter } from './action-list-attached-user-policies'
import { ActionListEntitiesForPolicyRouter } from './action-list-entities-for-policy'
import { ActionListGroupPoliciesRouter } from './action-list-group-policies'
import { ActionListGroupsRouter } from './action-list-groups'
import { ActionListGroupsForUserRouter } from './action-list-groups-for-user'
import { ActionListInstanceProfileTagsRouter } from './action-list-instance-profile-tags'
import { ActionListInstanceProfilesRouter } from './action-list-instance-profiles'
import { ActionListInstanceProfilesForRoleRouter } from './action-list-instance-profiles-for-role'
import { ActionListMFADeviceTagsRouter } from './action-list-mfa-device-tags'
import { ActionListMFADevicesRouter } from './action-list-mfa-devices'
import { ActionListOpenIDConnectProviderTagsRouter } from './action-list-open-id-connect-provider-tags'
import { ActionListOpenIDConnectProvidersRouter } from './action-list-open-id-connect-providers'
import { ActionListPoliciesRouter } from './action-list-policies'
import { ActionListPoliciesGrantingServiceAccessRouter } from './action-list-policies-granting-service-access'
import { ActionListPolicyTagsRouter } from './action-list-policy-tags'
import { ActionListPolicyVersionsRouter } from './action-list-policy-versions'
import { ActionListRolePoliciesRouter } from './action-list-role-policies'
import { ActionListRoleTagsRouter } from './action-list-role-tags'
import { ActionListRolesRouter } from './action-list-roles'
import { ActionListSAMLProviderTagsRouter } from './action-list-saml-provider-tags'
import { ActionListSAMLProvidersRouter } from './action-list-saml-providers'
import { ActionListSSHPublicKeysRouter } from './action-list-ssh-public-keys'
import { ActionListServerCertificateTagsRouter } from './action-list-server-certificate-tags'
import { ActionListServerCertificatesRouter } from './action-list-server-certificates'
import { ActionListServiceSpecificCredentialsRouter } from './action-list-service-specific-credentials'
import { ActionListSigningCertificatesRouter } from './action-list-signing-certificates'
import { ActionListUserPoliciesRouter } from './action-list-user-policies'
import { ActionListUserTagsRouter } from './action-list-user-tags'
import { ActionListUsersRouter } from './action-list-users'
import { ActionListVirtualMFADevicesRouter } from './action-list-virtual-mfa-devices'
import { ActionPutGroupPolicyRouter } from './action-put-group-policy'
import { ActionPutRolePermissionsBoundaryRouter } from './action-put-role-permissions-boundary'
import { ActionPutRolePolicyRouter } from './action-put-role-policy'
import { ActionPutUserPermissionsBoundaryRouter } from './action-put-user-permissions-boundary'
import { ActionPutUserPolicyRouter } from './action-put-user-policy'
import { ActionRemoveClientIDFromOpenIDConnectProviderRouter } from './action-remove-client-id-from-open-id-connect-provider'
import { ActionRemoveRoleFromInstanceProfileRouter } from './action-remove-role-from-instance-profile'
import { ActionRemoveUserFromGroupRouter } from './action-remove-user-from-group'
import { ActionResetServiceSpecificCredentialRouter } from './action-reset-service-specific-credential'
import { ActionResyncMFADeviceRouter } from './action-resync-mfa-device'
import { ActionSetDefaultPolicyVersionRouter } from './action-set-default-policy-version'
import { ActionSetSecurityTokenServicePreferencesRouter } from './action-set-security-token-service-preferences'
import { ActionSimulateCustomPolicyRouter } from './action-simulate-custom-policy'
import { ActionSimulatePrincipalPolicyRouter } from './action-simulate-principal-policy'
import { ActionTagInstanceProfileRouter } from './action-tag-instance-profile'
import { ActionTagMFADeviceRouter } from './action-tag-mfa-device'
import { ActionTagOpenIDConnectProviderRouter } from './action-tag-open-id-connect-provider'
import { ActionTagPolicyRouter } from './action-tag-policy'
import { ActionTagRoleRouter } from './action-tag-role'
import { ActionTagSAMLProviderRouter } from './action-tag-saml-provider'
import { ActionTagServerCertificateRouter } from './action-tag-server-certificate'
import { ActionTagUserRouter } from './action-tag-user'
import { ActionUntagInstanceProfileRouter } from './action-untag-instance-profile'
import { ActionUntagMFADeviceRouter } from './action-untag-mfa-device'
import { ActionUntagOpenIDConnectProviderRouter } from './action-untag-open-id-connect-provider'
import { ActionUntagPolicyRouter } from './action-untag-policy'
import { ActionUntagRoleRouter } from './action-untag-role'
import { ActionUntagSAMLProviderRouter } from './action-untag-saml-provider'
import { ActionUntagServerCertificateRouter } from './action-untag-server-certificate'
import { ActionUntagUserRouter } from './action-untag-user'
import { ActionUpdateAccessKeyRouter } from './action-update-access-key'
import { ActionUpdateAccountPasswordPolicyRouter } from './action-update-account-password-policy'
import { ActionUpdateAssumeRolePolicyRouter } from './action-update-assume-role-policy'
import { ActionUpdateGroupRouter } from './action-update-group'
import { ActionUpdateLoginProfileRouter } from './action-update-login-profile'
import { ActionUpdateOpenIDConnectProviderThumbprintRouter } from './action-update-open-id-connect-provider-thumbprint'
import { ActionUpdateRoleRouter } from './action-update-role'
import { ActionUpdateRoleDescriptionRouter } from './action-update-role-description'
import { ActionUpdateSAMLProviderRouter } from './action-update-saml-provider'
import { ActionUpdateSSHPublicKeyRouter } from './action-update-ssh-public-key'
import { ActionUpdateServerCertificateRouter } from './action-update-server-certificate'
import { ActionUpdateServiceSpecificCredentialRouter } from './action-update-service-specific-credential'
import { ActionUpdateSigningCertificateRouter } from './action-update-signing-certificate'
import { ActionUpdateUserRouter } from './action-update-user'
import { ActionUploadSSHPublicKeyRouter } from './action-upload-ssh-public-key'
import { ActionUploadServerCertificateRouter } from './action-upload-server-certificate'
import { ActionUploadSigningCertificateRouter } from './action-upload-signing-certificate'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddClientIDToOpenIDConnectProvider: ActionAddClientIDToOpenIDConnectProviderRouter,
  ActionAddRoleToInstanceProfile: ActionAddRoleToInstanceProfileRouter,
  ActionAddUserToGroup: ActionAddUserToGroupRouter,
  ActionAttachGroupPolicy: ActionAttachGroupPolicyRouter,
  ActionAttachRolePolicy: ActionAttachRolePolicyRouter,
  ActionAttachUserPolicy: ActionAttachUserPolicyRouter,
  ActionChangePassword: ActionChangePasswordRouter,
  ActionCreateAccessKey: ActionCreateAccessKeyRouter,
  ActionCreateAccountAlias: ActionCreateAccountAliasRouter,
  ActionCreateGroup: ActionCreateGroupRouter,
  ActionCreateInstanceProfile: ActionCreateInstanceProfileRouter,
  ActionCreateLoginProfile: ActionCreateLoginProfileRouter,
  ActionCreateOpenIDConnectProvider: ActionCreateOpenIDConnectProviderRouter,
  ActionCreatePolicy: ActionCreatePolicyRouter,
  ActionCreatePolicyVersion: ActionCreatePolicyVersionRouter,
  ActionCreateRole: ActionCreateRoleRouter,
  ActionCreateSAMLProvider: ActionCreateSAMLProviderRouter,
  ActionCreateServiceLinkedRole: ActionCreateServiceLinkedRoleRouter,
  ActionCreateServiceSpecificCredential: ActionCreateServiceSpecificCredentialRouter,
  ActionCreateUser: ActionCreateUserRouter,
  ActionCreateVirtualMFADevice: ActionCreateVirtualMFADeviceRouter,
  ActionDeactivateMFADevice: ActionDeactivateMFADeviceRouter,
  ActionDeleteAccessKey: ActionDeleteAccessKeyRouter,
  ActionDeleteAccountAlias: ActionDeleteAccountAliasRouter,
  ActionDeleteAccountPasswordPolicy: ActionDeleteAccountPasswordPolicyRouter,
  ActionDeleteGroup: ActionDeleteGroupRouter,
  ActionDeleteGroupPolicy: ActionDeleteGroupPolicyRouter,
  ActionDeleteInstanceProfile: ActionDeleteInstanceProfileRouter,
  ActionDeleteLoginProfile: ActionDeleteLoginProfileRouter,
  ActionDeleteOpenIDConnectProvider: ActionDeleteOpenIDConnectProviderRouter,
  ActionDeletePolicy: ActionDeletePolicyRouter,
  ActionDeletePolicyVersion: ActionDeletePolicyVersionRouter,
  ActionDeleteRole: ActionDeleteRoleRouter,
  ActionDeleteRolePermissionsBoundary: ActionDeleteRolePermissionsBoundaryRouter,
  ActionDeleteRolePolicy: ActionDeleteRolePolicyRouter,
  ActionDeleteSAMLProvider: ActionDeleteSAMLProviderRouter,
  ActionDeleteSSHPublicKey: ActionDeleteSSHPublicKeyRouter,
  ActionDeleteServerCertificate: ActionDeleteServerCertificateRouter,
  ActionDeleteServiceLinkedRole: ActionDeleteServiceLinkedRoleRouter,
  ActionDeleteServiceSpecificCredential: ActionDeleteServiceSpecificCredentialRouter,
  ActionDeleteSigningCertificate: ActionDeleteSigningCertificateRouter,
  ActionDeleteUser: ActionDeleteUserRouter,
  ActionDeleteUserPermissionsBoundary: ActionDeleteUserPermissionsBoundaryRouter,
  ActionDeleteUserPolicy: ActionDeleteUserPolicyRouter,
  ActionDeleteVirtualMFADevice: ActionDeleteVirtualMFADeviceRouter,
  ActionDetachGroupPolicy: ActionDetachGroupPolicyRouter,
  ActionDetachRolePolicy: ActionDetachRolePolicyRouter,
  ActionDetachUserPolicy: ActionDetachUserPolicyRouter,
  ActionEnableMFADevice: ActionEnableMFADeviceRouter,
  ActionGenerateCredentialReport: ActionGenerateCredentialReportRouter,
  ActionGenerateOrganizationsAccessReport: ActionGenerateOrganizationsAccessReportRouter,
  ActionGenerateServiceLastAccessedDetails: ActionGenerateServiceLastAccessedDetailsRouter,
  ActionGetAccessKeyLastUsed: ActionGetAccessKeyLastUsedRouter,
  ActionGetAccountAuthorizationDetails: ActionGetAccountAuthorizationDetailsRouter,
  ActionGetAccountPasswordPolicy: ActionGetAccountPasswordPolicyRouter,
  ActionGetAccountSummary: ActionGetAccountSummaryRouter,
  ActionGetContextKeysForCustomPolicy: ActionGetContextKeysForCustomPolicyRouter,
  ActionGetContextKeysForPrincipalPolicy: ActionGetContextKeysForPrincipalPolicyRouter,
  ActionGetCredentialReport: ActionGetCredentialReportRouter,
  ActionGetGroup: ActionGetGroupRouter,
  ActionGetGroupPolicy: ActionGetGroupPolicyRouter,
  ActionGetInstanceProfile: ActionGetInstanceProfileRouter,
  ActionGetLoginProfile: ActionGetLoginProfileRouter,
  ActionGetMFADevice: ActionGetMFADeviceRouter,
  ActionGetOpenIDConnectProvider: ActionGetOpenIDConnectProviderRouter,
  ActionGetOrganizationsAccessReport: ActionGetOrganizationsAccessReportRouter,
  ActionGetPolicy: ActionGetPolicyRouter,
  ActionGetPolicyVersion: ActionGetPolicyVersionRouter,
  ActionGetRole: ActionGetRoleRouter,
  ActionGetRolePolicy: ActionGetRolePolicyRouter,
  ActionGetSAMLProvider: ActionGetSAMLProviderRouter,
  ActionGetSSHPublicKey: ActionGetSSHPublicKeyRouter,
  ActionGetServerCertificate: ActionGetServerCertificateRouter,
  ActionGetServiceLastAccessedDetails: ActionGetServiceLastAccessedDetailsRouter,
  ActionGetServiceLastAccessedDetailsWithEntities:
    ActionGetServiceLastAccessedDetailsWithEntitiesRouter,
  ActionGetServiceLinkedRoleDeletionStatus: ActionGetServiceLinkedRoleDeletionStatusRouter,
  ActionGetUser: ActionGetUserRouter,
  ActionGetUserPolicy: ActionGetUserPolicyRouter,
  ActionListAccessKeys: ActionListAccessKeysRouter,
  ActionListAccountAliases: ActionListAccountAliasesRouter,
  ActionListAttachedGroupPolicies: ActionListAttachedGroupPoliciesRouter,
  ActionListAttachedRolePolicies: ActionListAttachedRolePoliciesRouter,
  ActionListAttachedUserPolicies: ActionListAttachedUserPoliciesRouter,
  ActionListEntitiesForPolicy: ActionListEntitiesForPolicyRouter,
  ActionListGroupPolicies: ActionListGroupPoliciesRouter,
  ActionListGroups: ActionListGroupsRouter,
  ActionListGroupsForUser: ActionListGroupsForUserRouter,
  ActionListInstanceProfileTags: ActionListInstanceProfileTagsRouter,
  ActionListInstanceProfiles: ActionListInstanceProfilesRouter,
  ActionListInstanceProfilesForRole: ActionListInstanceProfilesForRoleRouter,
  ActionListMFADeviceTags: ActionListMFADeviceTagsRouter,
  ActionListMFADevices: ActionListMFADevicesRouter,
  ActionListOpenIDConnectProviderTags: ActionListOpenIDConnectProviderTagsRouter,
  ActionListOpenIDConnectProviders: ActionListOpenIDConnectProvidersRouter,
  ActionListPolicies: ActionListPoliciesRouter,
  ActionListPoliciesGrantingServiceAccess: ActionListPoliciesGrantingServiceAccessRouter,
  ActionListPolicyTags: ActionListPolicyTagsRouter,
  ActionListPolicyVersions: ActionListPolicyVersionsRouter,
  ActionListRolePolicies: ActionListRolePoliciesRouter,
  ActionListRoleTags: ActionListRoleTagsRouter,
  ActionListRoles: ActionListRolesRouter,
  ActionListSAMLProviderTags: ActionListSAMLProviderTagsRouter,
  ActionListSAMLProviders: ActionListSAMLProvidersRouter,
  ActionListSSHPublicKeys: ActionListSSHPublicKeysRouter,
  ActionListServerCertificateTags: ActionListServerCertificateTagsRouter,
  ActionListServerCertificates: ActionListServerCertificatesRouter,
  ActionListServiceSpecificCredentials: ActionListServiceSpecificCredentialsRouter,
  ActionListSigningCertificates: ActionListSigningCertificatesRouter,
  ActionListUserPolicies: ActionListUserPoliciesRouter,
  ActionListUserTags: ActionListUserTagsRouter,
  ActionListUsers: ActionListUsersRouter,
  ActionListVirtualMFADevices: ActionListVirtualMFADevicesRouter,
  ActionPutGroupPolicy: ActionPutGroupPolicyRouter,
  ActionPutRolePermissionsBoundary: ActionPutRolePermissionsBoundaryRouter,
  ActionPutRolePolicy: ActionPutRolePolicyRouter,
  ActionPutUserPermissionsBoundary: ActionPutUserPermissionsBoundaryRouter,
  ActionPutUserPolicy: ActionPutUserPolicyRouter,
  ActionRemoveClientIDFromOpenIDConnectProvider:
    ActionRemoveClientIDFromOpenIDConnectProviderRouter,
  ActionRemoveRoleFromInstanceProfile: ActionRemoveRoleFromInstanceProfileRouter,
  ActionRemoveUserFromGroup: ActionRemoveUserFromGroupRouter,
  ActionResetServiceSpecificCredential: ActionResetServiceSpecificCredentialRouter,
  ActionResyncMFADevice: ActionResyncMFADeviceRouter,
  ActionSetDefaultPolicyVersion: ActionSetDefaultPolicyVersionRouter,
  ActionSetSecurityTokenServicePreferences: ActionSetSecurityTokenServicePreferencesRouter,
  ActionSimulateCustomPolicy: ActionSimulateCustomPolicyRouter,
  ActionSimulatePrincipalPolicy: ActionSimulatePrincipalPolicyRouter,
  ActionTagInstanceProfile: ActionTagInstanceProfileRouter,
  ActionTagMFADevice: ActionTagMFADeviceRouter,
  ActionTagOpenIDConnectProvider: ActionTagOpenIDConnectProviderRouter,
  ActionTagPolicy: ActionTagPolicyRouter,
  ActionTagRole: ActionTagRoleRouter,
  ActionTagSAMLProvider: ActionTagSAMLProviderRouter,
  ActionTagServerCertificate: ActionTagServerCertificateRouter,
  ActionTagUser: ActionTagUserRouter,
  ActionUntagInstanceProfile: ActionUntagInstanceProfileRouter,
  ActionUntagMFADevice: ActionUntagMFADeviceRouter,
  ActionUntagOpenIDConnectProvider: ActionUntagOpenIDConnectProviderRouter,
  ActionUntagPolicy: ActionUntagPolicyRouter,
  ActionUntagRole: ActionUntagRoleRouter,
  ActionUntagSAMLProvider: ActionUntagSAMLProviderRouter,
  ActionUntagServerCertificate: ActionUntagServerCertificateRouter,
  ActionUntagUser: ActionUntagUserRouter,
  ActionUpdateAccessKey: ActionUpdateAccessKeyRouter,
  ActionUpdateAccountPasswordPolicy: ActionUpdateAccountPasswordPolicyRouter,
  ActionUpdateAssumeRolePolicy: ActionUpdateAssumeRolePolicyRouter,
  ActionUpdateGroup: ActionUpdateGroupRouter,
  ActionUpdateLoginProfile: ActionUpdateLoginProfileRouter,
  ActionUpdateOpenIDConnectProviderThumbprint: ActionUpdateOpenIDConnectProviderThumbprintRouter,
  ActionUpdateRole: ActionUpdateRoleRouter,
  ActionUpdateRoleDescription: ActionUpdateRoleDescriptionRouter,
  ActionUpdateSAMLProvider: ActionUpdateSAMLProviderRouter,
  ActionUpdateSSHPublicKey: ActionUpdateSSHPublicKeyRouter,
  ActionUpdateServerCertificate: ActionUpdateServerCertificateRouter,
  ActionUpdateServiceSpecificCredential: ActionUpdateServiceSpecificCredentialRouter,
  ActionUpdateSigningCertificate: ActionUpdateSigningCertificateRouter,
  ActionUpdateUser: ActionUpdateUserRouter,
  ActionUploadSSHPublicKey: ActionUploadSSHPublicKeyRouter,
  ActionUploadServerCertificate: ActionUploadServerCertificateRouter,
  ActionUploadSigningCertificate: ActionUploadSigningCertificateRouter,
})
