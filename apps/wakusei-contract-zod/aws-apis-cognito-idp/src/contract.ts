import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddCustomAttributesRequestSchema,
  AddCustomAttributesResponseSchema,
  AdminAddUserToGroupRequestSchema,
  AdminConfirmSignUpRequestSchema,
  AdminConfirmSignUpResponseSchema,
  AdminCreateUserRequestSchema,
  AdminCreateUserResponseSchema,
  AdminDeleteUserAttributesRequestSchema,
  AdminDeleteUserAttributesResponseSchema,
  AdminDeleteUserRequestSchema,
  AdminDisableProviderForUserRequestSchema,
  AdminDisableProviderForUserResponseSchema,
  AdminDisableUserRequestSchema,
  AdminDisableUserResponseSchema,
  AdminEnableUserRequestSchema,
  AdminEnableUserResponseSchema,
  AdminForgetDeviceRequestSchema,
  AdminGetDeviceRequestSchema,
  AdminGetDeviceResponseSchema,
  AdminGetUserRequestSchema,
  AdminGetUserResponseSchema,
  AdminInitiateAuthRequestSchema,
  AdminInitiateAuthResponseSchema,
  AdminLinkProviderForUserRequestSchema,
  AdminLinkProviderForUserResponseSchema,
  AdminListDevicesRequestSchema,
  AdminListDevicesResponseSchema,
  AdminListGroupsForUserResponseSchema,
  AdminListUserAuthEventsResponseSchema,
  AdminRemoveUserFromGroupRequestSchema,
  AdminResetUserPasswordRequestSchema,
  AdminResetUserPasswordResponseSchema,
  AdminRespondToAuthChallengeRequestSchema,
  AdminRespondToAuthChallengeResponseSchema,
  AdminSetUserMFAPreferenceRequestSchema,
  AdminSetUserMFAPreferenceResponseSchema,
  AdminSetUserPasswordRequestSchema,
  AdminSetUserPasswordResponseSchema,
  AdminSetUserSettingsRequestSchema,
  AdminSetUserSettingsResponseSchema,
  AdminUpdateAuthEventFeedbackRequestSchema,
  AdminUpdateAuthEventFeedbackResponseSchema,
  AdminUpdateDeviceStatusRequestSchema,
  AdminUpdateDeviceStatusResponseSchema,
  AdminUpdateUserAttributesRequestSchema,
  AdminUpdateUserAttributesResponseSchema,
  AdminUserGlobalSignOutRequestSchema,
  AdminUserGlobalSignOutResponseSchema,
  AssociateSoftwareTokenRequestSchema,
  AssociateSoftwareTokenResponseSchema,
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  ConfirmDeviceRequestSchema,
  ConfirmDeviceResponseSchema,
  ConfirmForgotPasswordRequestSchema,
  ConfirmForgotPasswordResponseSchema,
  ConfirmSignUpRequestSchema,
  ConfirmSignUpResponseSchema,
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  CreateIdentityProviderRequestSchema,
  CreateIdentityProviderResponseSchema,
  CreateResourceServerRequestSchema,
  CreateResourceServerResponseSchema,
  CreateUserImportJobRequestSchema,
  CreateUserImportJobResponseSchema,
  CreateUserPoolClientRequestSchema,
  CreateUserPoolClientResponseSchema,
  CreateUserPoolDomainRequestSchema,
  CreateUserPoolDomainResponseSchema,
  CreateUserPoolRequestSchema,
  CreateUserPoolResponseSchema,
  DeleteGroupRequestSchema,
  DeleteIdentityProviderRequestSchema,
  DeleteResourceServerRequestSchema,
  DeleteUserAttributesRequestSchema,
  DeleteUserAttributesResponseSchema,
  DeleteUserPoolClientRequestSchema,
  DeleteUserPoolDomainRequestSchema,
  DeleteUserPoolDomainResponseSchema,
  DeleteUserPoolRequestSchema,
  DeleteUserRequestSchema,
  DescribeIdentityProviderRequestSchema,
  DescribeIdentityProviderResponseSchema,
  DescribeResourceServerRequestSchema,
  DescribeResourceServerResponseSchema,
  DescribeRiskConfigurationRequestSchema,
  DescribeRiskConfigurationResponseSchema,
  DescribeUserImportJobRequestSchema,
  DescribeUserImportJobResponseSchema,
  DescribeUserPoolClientRequestSchema,
  DescribeUserPoolClientResponseSchema,
  DescribeUserPoolDomainRequestSchema,
  DescribeUserPoolDomainResponseSchema,
  DescribeUserPoolRequestSchema,
  DescribeUserPoolResponseSchema,
  ForgetDeviceRequestSchema,
  ForgotPasswordRequestSchema,
  ForgotPasswordResponseSchema,
  GetCSVHeaderRequestSchema,
  GetCSVHeaderResponseSchema,
  GetDeviceRequestSchema,
  GetDeviceResponseSchema,
  GetGroupRequestSchema,
  GetGroupResponseSchema,
  GetIdentityProviderByIdentifierRequestSchema,
  GetIdentityProviderByIdentifierResponseSchema,
  GetLogDeliveryConfigurationRequestSchema,
  GetLogDeliveryConfigurationResponseSchema,
  GetSigningCertificateRequestSchema,
  GetSigningCertificateResponseSchema,
  GetUICustomizationRequestSchema,
  GetUICustomizationResponseSchema,
  GetUserAttributeVerificationCodeRequestSchema,
  GetUserAttributeVerificationCodeResponseSchema,
  GetUserPoolMfaConfigRequestSchema,
  GetUserPoolMfaConfigResponseSchema,
  GetUserRequestSchema,
  GetUserResponseSchema,
  GlobalSignOutRequestSchema,
  GlobalSignOutResponseSchema,
  GroupNameTypeSchema,
  InitiateAuthRequestSchema,
  InitiateAuthResponseSchema,
  ListDevicesRequestSchema,
  ListDevicesResponseSchema,
  ListGroupsResponseSchema,
  ListIdentityProvidersResponseSchema,
  ListResourceServersResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListUserImportJobsRequestSchema,
  ListUserImportJobsResponseSchema,
  ListUserPoolClientsResponseSchema,
  ListUserPoolsResponseSchema,
  ListUsersInGroupResponseSchema,
  ListUsersResponseSchema,
  ResendConfirmationCodeRequestSchema,
  ResendConfirmationCodeResponseSchema,
  RespondToAuthChallengeRequestSchema,
  RespondToAuthChallengeResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
  SearchedAttributeNamesListTypeSchema,
  SetLogDeliveryConfigurationRequestSchema,
  SetLogDeliveryConfigurationResponseSchema,
  SetRiskConfigurationRequestSchema,
  SetRiskConfigurationResponseSchema,
  SetUICustomizationRequestSchema,
  SetUICustomizationResponseSchema,
  SetUserMFAPreferenceRequestSchema,
  SetUserMFAPreferenceResponseSchema,
  SetUserPoolMfaConfigRequestSchema,
  SetUserPoolMfaConfigResponseSchema,
  SetUserSettingsRequestSchema,
  SetUserSettingsResponseSchema,
  SignUpRequestSchema,
  SignUpResponseSchema,
  StartUserImportJobRequestSchema,
  StartUserImportJobResponseSchema,
  StopUserImportJobRequestSchema,
  StopUserImportJobResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateAuthEventFeedbackRequestSchema,
  UpdateAuthEventFeedbackResponseSchema,
  UpdateDeviceStatusRequestSchema,
  UpdateDeviceStatusResponseSchema,
  UpdateGroupRequestSchema,
  UpdateGroupResponseSchema,
  UpdateIdentityProviderRequestSchema,
  UpdateIdentityProviderResponseSchema,
  UpdateResourceServerRequestSchema,
  UpdateResourceServerResponseSchema,
  UpdateUserAttributesRequestSchema,
  UpdateUserAttributesResponseSchema,
  UpdateUserPoolClientRequestSchema,
  UpdateUserPoolClientResponseSchema,
  UpdateUserPoolDomainRequestSchema,
  UpdateUserPoolDomainResponseSchema,
  UpdateUserPoolRequestSchema,
  UpdateUserPoolResponseSchema,
  UserFilterTypeSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
  VerifySoftwareTokenRequestSchema,
  VerifySoftwareTokenResponseSchema,
  VerifyUserAttributeRequestSchema,
  VerifyUserAttributeResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
      description:
        '<p>Adds additional user attributes to the user pool schema.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AddCustomAttributesRequestSchema)
    .output(AddCustomAttributesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
      description:
        '<p>Adds the specified user to the specified group.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminAddUserToGroupRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
      description:
        '<p>Confirms user registration as an admin without using a confirmation code. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminConfirmSignUpRequestSchema)
    .output(AdminConfirmSignUpResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
      description:
        '<p>Creates a new user in the specified user pool.</p> <p>If <code>MessageAction</code> isn\'t set, the default is to send a welcome message via email or phone (SMS).</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>This message is based on a template that you configured in your call to create or update a user pool. This template includes your custom sign-up instructions and placeholders for user name and temporary password.</p> <p>Alternatively, you can call <code>AdminCreateUser</code> with <code>SUPPRESS</code> for the <code>MessageAction</code> parameter, and Amazon Cognito won\'t send any email. </p> <p>In either case, the user will be in the <code>FORCE_CHANGE_PASSWORD</code> state until they sign in and change their password.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminCreateUserRequestSchema)
    .output(AdminCreateUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
      description:
        '<p>Deletes a user as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminDeleteUserRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
      description:
        '<p>Deletes the user attributes in a user pool as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminDeleteUserAttributesRequestSchema)
    .output(AdminDeleteUserAttributesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
      description:
        '<p>Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can\'t use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked <code>DestinationUser</code>, the user must create a new user account. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html">AdminLinkProviderForUser</a>.</p> <p>The <code>ProviderName</code> must match the value specified when creating an IdP for the pool. </p> <p>To deactivate a native username + password user, the <code>ProviderName</code> value must be <code>Cognito</code> and the <code>ProviderAttributeName</code> must be <code>Cognito_Subject</code>. The <code>ProviderAttributeValue</code> must be the name that is used in the user pool for the user.</p> <p>The <code>ProviderAttributeName</code> must always be <code>Cognito_Subject</code> for social IdPs. The <code>ProviderAttributeValue</code> must always be the exact subject that was used when the user was originally linked as a source user.</p> <p>For de-linking a SAML identity, there are two scenarios. If the linked identity has not yet been used to sign in, the <code>ProviderAttributeName</code> and <code>ProviderAttributeValue</code> must be the same values that were used for the <code>SourceUser</code> when the identities were originally linked using <code> AdminLinkProviderForUser</code> call. (If the linking was done with <code>ProviderAttributeName</code> set to <code>Cognito_Subject</code>, the same applies here). However, if the user has already signed in, the <code>ProviderAttributeName</code> must be <code>Cognito_Subject</code> and <code>ProviderAttributeValue</code> must be the subject of the SAML assertion.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminDisableProviderForUserRequestSchema)
    .output(AdminDisableProviderForUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
      description:
        '<p>Deactivates a user and revokes all access tokens for the user. A deactivated user can\'t sign in, but still appears in the responses to <code>GetUser</code> and <code>ListUsers</code> API requests.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminDisableUserRequestSchema)
    .output(AdminDisableUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
      description:
        '<p>Enables the specified user as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminEnableUserRequestSchema)
    .output(AdminEnableUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
      description:
        '<p>Forgets the device, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminForgetDeviceRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
      description:
        '<p>Gets the device, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminGetDeviceRequestSchema)
    .output(AdminGetDeviceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
      description:
        '<p>Gets the specified user by user name in a user pool as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminGetUserRequestSchema)
    .output(AdminGetUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
      description:
        '<p>Initiates the authentication flow, as an administrator.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminInitiateAuthRequestSchema)
    .output(AdminInitiateAuthResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
      description:
        '<p>Links an existing user account in a user pool (<code>DestinationUser</code>) to an identity from an external IdP (<code>SourceUser</code>) based on a specified attribute name and value from the external IdP. This allows you to create a link from the existing user account to an external federated user identity that has not yet been used to sign in. You can then use the federated user identity to sign in as the existing user account. </p> <p> For example, if there is an existing user with a username and password, this API links that user to a federated user identity. When the user signs in with a federated user identity, they sign in as the existing user account.</p> <note> <p>The maximum number of federated identities linked to a user is five.</p> </note> <important> <p>Because this API allows a user with an external federated identity to sign in as an existing user in the user pool, it is critical that it only be used with external IdPs and provider attributes that have been trusted by the application owner.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminLinkProviderForUserRequestSchema)
    .output(AdminLinkProviderForUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
      description:
        '<p>Lists devices, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminListDevicesRequestSchema)
    .output(AdminListDevicesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
      description:
        '<p>Lists the groups that the user belongs to.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Username: z.intersection(
          UsernameTypeSchema,
          z.any().meta({ description: 'The username for the user.' }),
        ),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
      }),
    )
    .output(AdminListGroupsForUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
      description:
        '<p>A history of user activity and any risks detected as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID.' }),
        ),
        Username: z.intersection(
          UsernameTypeSchema,
          z.any().meta({ description: 'The user pool username or an alias.' }),
        ),
      }),
    )
    .output(AdminListUserAuthEventsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
      description:
        '<p>Removes the specified user from the specified group.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminRemoveUserFromGroupRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
      description:
        '<p>Resets the specified user\'s password in a user pool as an administrator. Works on any user.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Deactivates a user\'s password, requiring them to change it. If a user tries to sign in after the API is called, Amazon Cognito responds with a <code>PasswordResetRequiredException</code> error. Your app must then perform the actions that reset your user\'s password: the forgot-password flow. In addition, if the user pool has phone verification selected and a verified phone number exists for the user, or if email verification is selected and a verified email exists for the user, calling this API will also result in sending a message to the end user with the code to change their password.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminResetUserPasswordRequestSchema)
    .output(AdminResetUserPasswordResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
      description:
        '<p>Responds to an authentication challenge, as an administrator.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminRespondToAuthChallengeRequestSchema)
    .output(AdminRespondToAuthChallengeResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
      description:
        '<p>The user\'s multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminSetUserMFAPreferenceRequestSchema)
    .output(AdminSetUserMFAPreferenceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
      description:
        '<p>Sets the specified user\'s password in a user pool as an administrator. Works on any user. </p> <p>The password can be temporary or permanent. If it is temporary, the user status enters the <code>FORCE_CHANGE_PASSWORD</code> state. When the user next tries to sign in, the InitiateAuth/AdminInitiateAuth response will contain the <code>NEW_PASSWORD_REQUIRED</code> challenge. If the user doesn\'t sign in before it expires, the user won\'t be able to sign in, and an administrator must reset their password. </p> <p>Once the user has set a new password, or the password is permanent, the user status is set to <code>Confirmed</code>.</p> <p> <code>AdminSetUserPassword</code> can set a password for the user profile that Amazon Cognito creates for third-party federated users. When you set a password, the federated user\'s status changes from <code>EXTERNAL_PROVIDER</code> to <code>CONFIRMED</code>. A user in this state can sign in as a federated user, and initiate authentication flows in the API like a linked native user. They can also modify their password and attributes in token-authenticated API requests like <code>ChangePassword</code> and <code>UpdateUserAttributes</code>. As a best security practice and to keep users in sync with your external IdP, don\'t set passwords on federated user profiles. To set up a federated user for native sign-in with a linked native user, refer to <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-identity-federation-consolidate-users.html">Linking federated users to an existing user profile</a>.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminSetUserPasswordRequestSchema)
    .output(AdminSetUserPasswordResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
      description:
        '<p> <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can\'t use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminSetUserMFAPreference.html">AdminSetUserMFAPreference</a> instead.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminSetUserSettingsRequestSchema)
    .output(AdminSetUserSettingsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedback: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
      description:
        '<p>Provides feedback for an authentication event indicating if it was from a valid user. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminUpdateAuthEventFeedbackRequestSchema)
    .output(AdminUpdateAuthEventFeedbackResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
      description:
        '<p>Updates the device status as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminUpdateDeviceStatusRequestSchema)
    .output(AdminUpdateDeviceStatusResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
      description:
        '<note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Updates the specified user\'s attributes, including developer attributes, as an administrator. Works on any user.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>In addition to updating user attributes, this API can also be used to mark phone and email as verified.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminUpdateUserAttributesRequestSchema)
    .output(AdminUpdateUserAttributesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
      description:
        '<p>Signs out a user from all devices. <code>AdminUserGlobalSignOut</code> invalidates all identity, access and refresh tokens that Amazon Cognito has issued to a user. A user can still use a hosted UI cookie to retrieve new tokens for the duration of the 1-hour cookie validity period.</p> <p>Your app isn\'t aware that a user\'s access token is revoked unless it attempts to authorize a user pools API request with an access token that contains the scope <code>aws.cognito.signin.user.admin</code>. Your app might otherwise accept access tokens until they expire.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(AdminUserGlobalSignOutRequestSchema)
    .output(AdminUserGlobalSignOutResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
      description:
        "<p>Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an <code>AssociateSoftwareToken</code> request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito.</p> <note> <p>Amazon Cognito disassociates an existing software token when you verify the new token in a <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifySoftwareToken.html\"> VerifySoftwareToken</a> API request. If you don't verify the software token and your user pool doesn't require MFA, the user can then authenticate with user name and password credentials alone. If your user pool requires TOTP MFA, Amazon Cognito generates an <code>MFA_SETUP</code> or <code>SOFTWARE_TOKEN_SETUP</code> challenge each time your user signs. Complete setup with <code>AssociateSoftwareToken</code> and <code>VerifySoftwareToken</code>.</p> <p>After you set up software token MFA for your user, Amazon Cognito generates a <code>SOFTWARE_TOKEN_MFA</code> challenge when they authenticate. Respond to this challenge with your user's TOTP.</p> </note> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(AssociateSoftwareTokenRequestSchema)
    .output(AssociateSoftwareTokenResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceChangePassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
      description:
        "<p>Changes the password for a specified user in a user pool.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ChangePasswordRequestSchema)
    .output(ChangePasswordResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
      description:
        "<p>Confirms tracking of the device. This API call is the call that begins device tracking.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ConfirmDeviceRequestSchema)
    .output(ConfirmDeviceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
      description:
        "<p>Allows a user to enter a confirmation code to reset a forgotten password.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ConfirmForgotPasswordRequestSchema)
    .output(ConfirmForgotPasswordResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
      description:
        "<p>Confirms registration of a new user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ConfirmSignUpRequestSchema)
    .output(ConfirmSignUpResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
      description:
        '<p>Creates a new group in the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateGroupRequestSchema)
    .output(CreateGroupResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
      description:
        '<p>Creates an IdP for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateIdentityProviderRequestSchema)
    .output(CreateIdentityProviderResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
      description:
        '<p>Creates a new OAuth2.0 resource server and defines custom scopes within it.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateResourceServerRequestSchema)
    .output(CreateResourceServerResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
      description:
        '<p>Creates a user import job.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateUserImportJobRequestSchema)
    .output(CreateUserImportJobResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
      description:
        '<note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Creates a new Amazon Cognito user pool and sets the password policy for the pool.</p> <important> <p>If you don\'t provide a value for an attribute, Amazon Cognito sets it to its default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateUserPoolRequestSchema)
    .output(CreateUserPoolResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
      description:
        '<p>Creates the user pool client.</p> <p>When you create a new user pool client, token revocation is automatically activated. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <important> <p>If you don\'t provide a value for an attribute, Amazon Cognito sets it to its default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateUserPoolClientRequestSchema)
    .output(CreateUserPoolClientResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
      description:
        '<p>Creates a new domain for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateUserPoolDomainRequestSchema)
    .output(CreateUserPoolDomainResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
      description:
        '<p>Deletes a group.</p> <p>Calling this action requires developer credentials.</p>',
      successDescription: 'Success',
    })
    .input(DeleteGroupRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
      description: 'Deletes an IdP for a user pool.',
      successDescription: 'Success',
    })
    .input(DeleteIdentityProviderRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
      description: 'Deletes a resource server.',
      successDescription: 'Success',
    })
    .input(DeleteResourceServerRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
      description:
        "<p>Allows a user to delete their own user profile.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
      description:
        "<p>Deletes the attributes for a user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteUserAttributesRequestSchema)
    .output(DeleteUserAttributesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
      description: 'Deletes the specified Amazon Cognito user pool.',
      successDescription: 'Success',
    })
    .input(DeleteUserPoolRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
      description: 'Allows the developer to delete the user pool client.',
      successDescription: 'Success',
    })
    .input(DeleteUserPoolClientRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
      description: 'Deletes a domain for a user pool.',
      successDescription: 'Success',
    })
    .input(DeleteUserPoolDomainRequestSchema)
    .output(DeleteUserPoolDomainResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
      description: 'Gets information about a specific IdP.',
      successDescription: 'Success',
    })
    .input(DescribeIdentityProviderRequestSchema)
    .output(DescribeIdentityProviderResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
      description: 'Describes a resource server.',
      successDescription: 'Success',
    })
    .input(DescribeResourceServerRequestSchema)
    .output(DescribeResourceServerResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
      description: 'Describes the risk configuration.',
      successDescription: 'Success',
    })
    .input(DescribeRiskConfigurationRequestSchema)
    .output(DescribeRiskConfigurationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
      description: 'Describes the user import job.',
      successDescription: 'Success',
    })
    .input(DescribeUserImportJobRequestSchema)
    .output(DescribeUserImportJobResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
      description:
        '<p>Returns the configuration information and metadata of the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DescribeUserPoolRequestSchema)
    .output(DescribeUserPoolResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
      description:
        '<p>Client method for returning the configuration information and metadata of the specified user pool app client.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DescribeUserPoolClientRequestSchema)
    .output(DescribeUserPoolClientResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
      description: 'Gets information about a domain.',
      successDescription: 'Success',
    })
    .input(DescribeUserPoolDomainRequestSchema)
    .output(DescribeUserPoolDomainResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceForgetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
      description:
        "<p>Forgets the specified device.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ForgetDeviceRequestSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceForgotPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
      description:
        '<p>Calling this API causes a message to be sent to the end user with a confirmation code that is required to change the user\'s password. For the <code>Username</code> parameter, you can use the username or user alias. The method used to send the confirmation code is sent according to the specified AccountRecoverySetting. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-recover-a-user-account.html">Recovering User Accounts</a> in the <i>Amazon Cognito Developer Guide</i>. To use the confirmation code for resetting the password, call <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmForgotPassword.html">ConfirmForgotPassword</a>. </p> <p>If neither a verified phone number nor a verified email exists, this API returns <code>InvalidParameterException</code>. If your app client has a client secret and you don\'t provide a <code>SECRET_HASH</code> parameter, this API returns <code>NotAuthorizedException</code>.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(ForgotPasswordRequestSchema)
    .output(ForgotPasswordResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
      description:
        'Gets the header information for the comma-separated value (CSV) file to be used as input for the user import job.',
      successDescription: 'Success',
    })
    .input(GetCSVHeaderRequestSchema)
    .output(GetCSVHeaderResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
      description:
        "<p>Gets the device.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(GetDeviceRequestSchema)
    .output(GetDeviceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
      description:
        '<p>Gets a group.</p> <p>Calling this action requires developer credentials.</p>',
      successDescription: 'Success',
    })
    .input(GetGroupRequestSchema)
    .output(GetGroupResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
      description: 'Gets the specified IdP.',
      successDescription: 'Success',
    })
    .input(GetIdentityProviderByIdentifierRequestSchema)
    .output(GetIdentityProviderByIdentifierResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
      description: 'Gets the detailed activity logging configuration for a user pool.',
      successDescription: 'Success',
    })
    .input(GetLogDeliveryConfigurationRequestSchema)
    .output(GetLogDeliveryConfigurationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
      description:
        "<p>This method takes a user pool ID, and returns the signing certificate. The issued certificate is valid for 10 years from the date of issue.</p> <p>Amazon Cognito issues and assigns a new signing certificate annually. This process returns a new value in the response to <code>GetSigningCertificate</code>, but doesn't invalidate the original certificate.</p>",
      successDescription: 'Success',
    })
    .input(GetSigningCertificateRequestSchema)
    .output(GetSigningCertificateResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
      description:
        "Gets the user interface (UI) Customization information for a particular app client's app UI, if any such information exists for the client. If nothing is set for the particular client, but there is an existing pool level customization (the app <code>clientId</code> is <code>ALL</code>), then that information is returned. If nothing is present, then an empty shape is returned.",
      successDescription: 'Success',
    })
    .input(GetUICustomizationRequestSchema)
    .output(GetUICustomizationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
      description:
        "<p>Gets the user attributes and metadata for a user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(GetUserRequestSchema)
    .output(GetUserResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
      description:
        '<p>Generates a user attribute verification code for the specified attribute name. Sends a message to a user with a code that they must return in a VerifyUserAttribute request.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetUserAttributeVerificationCodeRequestSchema)
    .output(GetUserAttributeVerificationCodeResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
      description: 'Gets the user pool multi-factor authentication (MFA) configuration.',
      successDescription: 'Success',
    })
    .input(GetUserPoolMfaConfigRequestSchema)
    .output(GetUserPoolMfaConfigResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
      description:
        "<p>Signs out a user from all devices. <code>GlobalSignOut</code> invalidates all identity, access and refresh tokens that Amazon Cognito has issued to a user. A user can still use a hosted UI cookie to retrieve new tokens for the duration of the 1-hour cookie validity period.</p> <p>Your app isn't aware that a user's access token is revoked unless it attempts to authorize a user pools API request with an access token that contains the scope <code>aws.cognito.signin.user.admin</code>. Your app might otherwise accept access tokens until they expire.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(GlobalSignOutRequestSchema)
    .output(GlobalSignOutResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
      description:
        '<p>Initiates sign-in for a user in the Amazon Cognito user directory. You can\'t sign in a user with a federated IdP with <code>InitiateAuth</code>. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-identity-federation.html"> Adding user pool sign-in through a third party</a>.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(InitiateAuthRequestSchema)
    .output(InitiateAuthResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
      description:
        "<p>Lists the sign-in devices that Amazon Cognito has registered to the current user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(ListDevicesRequestSchema)
    .output(ListDevicesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
      description:
        '<p>Lists the groups associated with a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
      }),
    )
    .output(ListGroupsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
      description:
        '<p>Lists information about all IdPs for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID.' }),
        ),
      }),
    )
    .output(ListIdentityProvidersResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
      description:
        '<p>Lists the resource servers for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
      }),
    )
    .output(ListResourceServersResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
      description:
        '<p>Lists the tags that are assigned to an Amazon Cognito user pool.</p> <p>A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>You can use this action up to 10 times per second, per account.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
      description:
        '<p>Lists user import jobs for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(ListUserImportJobsRequestSchema)
    .output(ListUserImportJobsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
      description:
        '<p>Lists the clients that have been created for the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z
            .any()
            .meta({
              description:
                'The user pool ID for the user pool where you want to list user pool clients.',
            }),
        ),
      }),
    )
    .output(ListUserPoolClientsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPools: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
      description:
        '<p>Lists the user pools associated with an Amazon Web Services account.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListUserPoolsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
      description:
        '<p>Lists users and their basic details in a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        PaginationToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z
            .any()
            .meta({
              description:
                'The user pool ID for the user pool on which the search should be performed.',
            }),
        ),
        AttributesToGet: z
          .intersection(
            SearchedAttributeNamesListTypeSchema,
            z
              .any()
              .meta({
                description:
                  "A JSON array of user attribute names, for example <code>given_name</code>, that you want Amazon Cognito to include in the response for each user. When you don't provide an <code>AttributesToGet</code> parameter, Amazon Cognito returns all attributes for each user.",
              }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            UserFilterTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter string of the form "<i>AttributeName</i> <i>Filter-Type</i> "<i>AttributeValue</i>"". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, "<code>family_name</code> = \\"Reddy\\"".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, "<code>given_name</code> = \\"Jon\\"". For a prefix ("starts with") match, use ^=, for example, "<code>given_name</code> ^= \\"Jon\\"". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren\'t searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">FilteringCLI output</a> in the <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api">Searching for Users Using the ListUsers API</a> and <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
      description:
        '<p>Lists the users in the specified group.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
        GroupName: z.intersection(
          GroupNameTypeSchema,
          z.any().meta({ description: 'The name of the group.' }),
        ),
      }),
    )
    .output(ListUsersInGroupResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
      description:
        '<p>Resends the confirmation (for confirmation of registration) to a specific user in the user pool.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(ResendConfirmationCodeRequestSchema)
    .output(ResendConfirmationCodeResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
      description:
        '<p>Responds to the authentication challenge.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(RespondToAuthChallengeRequestSchema)
    .output(RespondToAuthChallengeResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceRevokeToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
      description:
        "<p>Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(RevokeTokenRequestSchema)
    .output(RevokeTokenResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
      description:
        'Sets up or modifies the detailed activity logging configuration of a user pool.',
      successDescription: 'Success',
    })
    .input(SetLogDeliveryConfigurationRequestSchema)
    .output(SetLogDeliveryConfigurationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
      description:
        '<p>Configures actions on detected risks. To delete the risk configuration for <code>UserPoolId</code> or <code>ClientId</code>, pass null values for all four configuration types.</p> <p>To activate Amazon Cognito advanced security features, update the user pool to include the <code>UserPoolAddOns</code> key<code>AdvancedSecurityMode</code>.</p>',
      successDescription: 'Success',
    })
    .input(SetRiskConfigurationRequestSchema)
    .output(SetRiskConfigurationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
      description:
        "<p>Sets the user interface (UI) customization information for a user pool's built-in app UI.</p> <p>You can specify app UI customization settings for a single client (with a specific <code>clientId</code>) or for all clients (by setting the <code>clientId</code> to <code>ALL</code>). If you specify <code>ALL</code>, the default configuration is used for every client that has no previously set UI customization. If you specify UI customization settings for a particular client, it will no longer return to the <code>ALL</code> configuration.</p> <note> <p>To use this API, your user pool must have a domain associated with it. Otherwise, there is no place to host the app's pages, and the service will throw an error.</p> </note>",
      successDescription: 'Success',
    })
    .input(SetUICustomizationRequestSchema)
    .output(SetUICustomizationResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
      description:
        "<p>Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(SetUserMFAPreferenceRequestSchema)
    .output(SetUserMFAPreferenceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
      description:
        '<p>Sets the user pool multi-factor authentication (MFA) configuration.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(SetUserPoolMfaConfigRequestSchema)
    .output(SetUserPoolMfaConfigResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
      description:
        '<p> <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can\'t use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserMFAPreference.html">SetUserMFAPreference</a> instead.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(SetUserSettingsRequestSchema)
    .output(SetUserSettingsResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceSignUp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
      description:
        '<p>Registers the user in the specified user pool and creates a user name, password, and user attributes.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(SignUpRequestSchema)
    .output(SignUpResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
      description: 'Starts the user import.',
      successDescription: 'Success',
    })
    .input(StartUserImportJobRequestSchema)
    .output(StartUserImportJobResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
      description: 'Stops the user import job.',
      successDescription: 'Success',
    })
    .input(StopUserImportJobRequestSchema)
    .output(StopUserImportJobResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
      description:
        '<p>Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of a user pool, one for testing and another for production, you might assign an <code>Environment</code> tag key to both user pools. The value of this key might be <code>Test</code> for one user pool, and <code>Production</code> for the other.</p> <p>Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your user pools. In an Identity and Access Management policy, you can constrain permissions for user pools based on specific tags or tag values.</p> <p>You can use this action up to 5 times per second, per account. A user pool can have as many as 50 tags.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
      description:
        'Removes the specified tags from an Amazon Cognito user pool. You can use this action up to 5 times per second, per account.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedback: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
      description:
        "<p>Provides the feedback for an authentication event, whether it was from a valid user or not. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateAuthEventFeedbackRequestSchema)
    .output(UpdateAuthEventFeedbackResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
      description:
        "<p>Updates the device status.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateDeviceStatusRequestSchema)
    .output(UpdateDeviceStatusResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
      description:
        '<p>Updates the specified group with the specified attributes.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateGroupRequestSchema)
    .output(UpdateGroupResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
      description:
        '<p>Updates IdP information for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateIdentityProviderRequestSchema)
    .output(UpdateIdentityProviderResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
      description:
        '<p>Updates the name and scopes of resource server. All other fields are read-only.</p> <important> <p>If you don\'t provide a value for an attribute, it is set to the default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateResourceServerRequestSchema)
    .output(UpdateResourceServerResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
      description:
        '<p>Allows a user to update a specific attribute (one at a time).</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateUserAttributesRequestSchema)
    .output(UpdateUserAttributesResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
      description:
        '<note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Updates the specified user pool with the specified attributes. You can get a list of the current user pool settings using <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html">DescribeUserPool</a>.</p> <important> <p>If you don\'t provide a value for an attribute, Amazon Cognito sets it to its default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateUserPoolRequestSchema)
    .output(UpdateUserPoolResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
      description:
        '<p>Updates the specified user pool app client with the specified attributes. You can get a list of the current user pool app client settings using <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPoolClient.html">DescribeUserPoolClient</a>.</p> <important> <p>If you don\'t provide a value for an attribute, Amazon Cognito sets it to its default value.</p> </important> <p>You can also use this operation to enable token revocation for user pool clients. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateUserPoolClientRequestSchema)
    .output(UpdateUserPoolClientResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
      description:
        '<p>Updates the Secure Sockets Layer (SSL) certificate for the custom domain for your user pool.</p> <p>You can use this operation to provide the Amazon Resource Name (ARN) of a new certificate to Amazon Cognito. You can\'t use it to change the domain for a user pool.</p> <p>A custom domain is used to host the Amazon Cognito hosted UI, which provides sign-up and sign-in pages for your application. When you set up a custom domain, you provide a certificate that you manage with Certificate Manager (ACM). When necessary, you can use this operation to change the certificate that you applied to your custom domain.</p> <p>Usually, this is unnecessary following routine certificate renewal with ACM. When you renew your existing certificate in ACM, the ARN for your certificate remains the same, and your custom domain uses the new certificate automatically.</p> <p>However, if you replace your existing certificate with a new one, ACM gives the new certificate a new ARN. To apply the new certificate to your custom domain, you must provide this ARN to Amazon Cognito.</p> <p>When you add your new certificate in ACM, you must choose US East (N. Virginia) as the Amazon Web Services Region.</p> <p>After you submit your request, Amazon Cognito requires up to 1 hour to distribute your new certificate to your custom domain.</p> <p>For more information about adding a custom domain to your user pool, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html">Using Your Own Domain for the Hosted UI</a>.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateUserPoolDomainRequestSchema)
    .output(UpdateUserPoolDomainResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
      description:
        "<p>Use this API to register a user's entered time-based one-time password (TOTP) code and mark the user's software token MFA status as \"verified\" if successful. The request takes an access token or a session string, but not both.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      successDescription: 'Success',
    })
    .input(VerifySoftwareTokenRequestSchema)
    .output(VerifySoftwareTokenResponseSchema),
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
      description:
        '<p>Verifies the specified user attributes in the user pool.</p> <p> If your user pool requires verification before Amazon Cognito updates the attribute value, VerifyUserAttribute updates the affected attribute to its pending value. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserAttributeUpdateSettingsType.html"> UserAttributeUpdateSettingsType</a>. </p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(VerifyUserAttributeRequestSchema)
    .output(VerifyUserAttributeResponseSchema),
}
