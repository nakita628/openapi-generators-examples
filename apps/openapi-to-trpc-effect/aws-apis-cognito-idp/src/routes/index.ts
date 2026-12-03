import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesRouter } from './x-amz-target-aws-cognito-identity-provider-service-add-custom-attributes'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-add-user-to-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-confirm-sign-up'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-create-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-delete-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-delete-user-attributes'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-disable-provider-for-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-disable-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-enable-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-forget-device'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-get-device'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-get-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-initiate-auth'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-link-provider-for-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-list-devices'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-list-groups-for-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-list-user-auth-events'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-remove-user-from-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-reset-user-password'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-respond-to-auth-challenge'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-set-user-mfa-preference'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-set-user-password'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-set-user-settings'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-update-auth-event-feedback'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-update-device-status'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-update-user-attributes'
import { XAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutRouter } from './x-amz-target-aws-cognito-identity-provider-service-admin-user-global-sign-out'
import { XAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenRouter } from './x-amz-target-aws-cognito-identity-provider-service-associate-software-token'
import { XAmzTargetAWSCognitoIdentityProviderServiceChangePasswordRouter } from './x-amz-target-aws-cognito-identity-provider-service-change-password'
import { XAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceRouter } from './x-amz-target-aws-cognito-identity-provider-service-confirm-device'
import { XAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordRouter } from './x-amz-target-aws-cognito-identity-provider-service-confirm-forgot-password'
import { XAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpRouter } from './x-amz-target-aws-cognito-identity-provider-service-confirm-sign-up'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-identity-provider'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-resource-server'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-user-import-job'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-user-pool'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-user-pool-client'
import { XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainRouter } from './x-amz-target-aws-cognito-identity-provider-service-create-user-pool-domain'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-identity-provider'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-resource-server'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-user-attributes'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-user-pool'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-user-pool-client'
import { XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainRouter } from './x-amz-target-aws-cognito-identity-provider-service-delete-user-pool-domain'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-identity-provider'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-resource-server'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-risk-configuration'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-user-import-job'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-user-pool'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-user-pool-client'
import { XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainRouter } from './x-amz-target-aws-cognito-identity-provider-service-describe-user-pool-domain'
import { XAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceRouter } from './x-amz-target-aws-cognito-identity-provider-service-forget-device'
import { XAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordRouter } from './x-amz-target-aws-cognito-identity-provider-service-forgot-password'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-csv-header'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetDeviceRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-device'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-identity-provider-by-identifier'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-log-delivery-configuration'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-signing-certificate'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-ui-customization'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetUserRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-user'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-user-attribute-verification-code'
import { XAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigRouter } from './x-amz-target-aws-cognito-identity-provider-service-get-user-pool-mfa-config'
import { XAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutRouter } from './x-amz-target-aws-cognito-identity-provider-service-global-sign-out'
import { XAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthRouter } from './x-amz-target-aws-cognito-identity-provider-service-initiate-auth'
import { XAmzTargetAWSCognitoIdentityProviderServiceListDevicesRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-devices'
import { XAmzTargetAWSCognitoIdentityProviderServiceListGroupsRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-groups'
import { XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-identity-providers'
import { XAmzTargetAWSCognitoIdentityProviderServiceListResourceServersRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-resource-servers'
import { XAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-tags-for-resource'
import { XAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-user-import-jobs'
import { XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-user-pool-clients'
import { XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-user-pools'
import { XAmzTargetAWSCognitoIdentityProviderServiceListUsersRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-users'
import { XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-list-users-in-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeRouter } from './x-amz-target-aws-cognito-identity-provider-service-resend-confirmation-code'
import { XAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeRouter } from './x-amz-target-aws-cognito-identity-provider-service-respond-to-auth-challenge'
import { XAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenRouter } from './x-amz-target-aws-cognito-identity-provider-service-revoke-token'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-log-delivery-configuration'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-risk-configuration'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-ui-customization'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-user-mfa-preference'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-user-pool-mfa-config'
import { XAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsRouter } from './x-amz-target-aws-cognito-identity-provider-service-set-user-settings'
import { XAmzTargetAWSCognitoIdentityProviderServiceSignUpRouter } from './x-amz-target-aws-cognito-identity-provider-service-sign-up'
import { XAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobRouter } from './x-amz-target-aws-cognito-identity-provider-service-start-user-import-job'
import { XAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobRouter } from './x-amz-target-aws-cognito-identity-provider-service-stop-user-import-job'
import { XAmzTargetAWSCognitoIdentityProviderServiceTagResourceRouter } from './x-amz-target-aws-cognito-identity-provider-service-tag-resource'
import { XAmzTargetAWSCognitoIdentityProviderServiceUntagResourceRouter } from './x-amz-target-aws-cognito-identity-provider-service-untag-resource'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-auth-event-feedback'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-device-status'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-group'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-identity-provider'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-resource-server'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-user-attributes'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-user-pool'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-user-pool-client'
import { XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainRouter } from './x-amz-target-aws-cognito-identity-provider-service-update-user-pool-domain'
import { XAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenRouter } from './x-amz-target-aws-cognito-identity-provider-service-verify-software-token'
import { XAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeRouter } from './x-amz-target-aws-cognito-identity-provider-service-verify-user-attribute'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes:
    XAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut:
    XAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken:
    XAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceChangePassword:
    XAmzTargetAWSCognitoIdentityProviderServiceChangePasswordRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice:
    XAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword:
    XAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp:
    XAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain:
    XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteUser:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain:
    XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain:
    XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceForgetDevice:
    XAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceForgotPassword:
    XAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader:
    XAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetDevice:
    XAmzTargetAWSCognitoIdentityProviderServiceGetDeviceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceGetGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier:
    XAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration:
    XAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate:
    XAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization:
    XAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetUser:
    XAmzTargetAWSCognitoIdentityProviderServiceGetUserRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode:
    XAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig:
    XAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut:
    XAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth:
    XAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListDevices:
    XAmzTargetAWSCognitoIdentityProviderServiceListDevicesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListGroups:
    XAmzTargetAWSCognitoIdentityProviderServiceListGroupsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders:
    XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListResourceServers:
    XAmzTargetAWSCognitoIdentityProviderServiceListResourceServersRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListTagsForResource:
    XAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs:
    XAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients:
    XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListUserPools:
    XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListUsers:
    XAmzTargetAWSCognitoIdentityProviderServiceListUsersRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode:
    XAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge:
    XAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceRevokeToken:
    XAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration:
    XAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration:
    XAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization:
    XAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference:
    XAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig:
    XAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings:
    XAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceSignUp:
    XAmzTargetAWSCognitoIdentityProviderServiceSignUpRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob:
    XAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob:
    XAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceTagResource:
    XAmzTargetAWSCognitoIdentityProviderServiceTagResourceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUntagResource:
    XAmzTargetAWSCognitoIdentityProviderServiceUntagResourceRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain:
    XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken:
    XAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenRouter,
  XAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute:
    XAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeRouter,
})
