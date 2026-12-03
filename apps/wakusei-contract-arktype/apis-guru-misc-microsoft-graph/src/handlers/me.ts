import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMe = os.patchMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivities = os.getMeActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeActivities = os.postMeActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesCount = os.getMeActivitiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesMicrosoftGraphRecent = os.getMeActivitiesMicrosoftGraphRecent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeActivitiesUserActivityId = os.getMeActivitiesUserActivityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeActivitiesUserActivityId = os.deleteMeActivitiesUserActivityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeActivitiesUserActivityId = os.patchMeActivitiesUserActivityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeActivitiesUserActivityIdHistoryItems =
  os.getMeActivitiesUserActivityIdHistoryItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeActivitiesUserActivityIdHistoryItems =
  os.postMeActivitiesUserActivityIdHistoryItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesUserActivityIdHistoryItemsCount =
  os.getMeActivitiesUserActivityIdHistoryItemsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId =
  os.getMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId =
  os.deleteMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId =
  os.patchMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemIdActivity =
  os.getMeActivitiesUserActivityIdHistoryItemsActivityHistoryItemIdActivity.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAgreementAcceptances = os.getMeAgreementAcceptances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAgreementAcceptancesCount = os.getMeAgreementAcceptancesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAgreementAcceptancesAgreementAcceptanceId =
  os.getMeAgreementAcceptancesAgreementAcceptanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAppRoleAssignments = os.getMeAppRoleAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAppRoleAssignments = os.postMeAppRoleAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAppRoleAssignmentsCount = os.getMeAppRoleAssignmentsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAppRoleAssignmentsAppRoleAssignmentId =
  os.getMeAppRoleAssignmentsAppRoleAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAppRoleAssignmentsAppRoleAssignmentId =
  os.deleteMeAppRoleAssignmentsAppRoleAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAppRoleAssignmentsAppRoleAssignmentId =
  os.patchMeAppRoleAssignmentsAppRoleAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthentication = os.getMeAuthentication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAuthentication = os.deleteMeAuthentication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAuthentication = os.patchMeAuthentication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationEmailMethods = os.getMeAuthenticationEmailMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAuthenticationEmailMethods = os.postMeAuthenticationEmailMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationEmailMethodsCount = os.getMeAuthenticationEmailMethodsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationEmailMethodsEmailAuthenticationMethodId =
  os.getMeAuthenticationEmailMethodsEmailAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAuthenticationEmailMethodsEmailAuthenticationMethodId =
  os.deleteMeAuthenticationEmailMethodsEmailAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAuthenticationEmailMethodsEmailAuthenticationMethodId =
  os.patchMeAuthenticationEmailMethodsEmailAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationFido2Methods = os.getMeAuthenticationFido2Methods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationFido2MethodsCount = os.getMeAuthenticationFido2MethodsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationFido2MethodsFido2AuthenticationMethodId =
  os.getMeAuthenticationFido2MethodsFido2AuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAuthenticationFido2MethodsFido2AuthenticationMethodId =
  os.deleteMeAuthenticationFido2MethodsFido2AuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationMethods = os.getMeAuthenticationMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAuthenticationMethods = os.postMeAuthenticationMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationMethodsCount = os.getMeAuthenticationMethodsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationMethodsAuthenticationMethodId =
  os.getMeAuthenticationMethodsAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAuthenticationMethodsAuthenticationMethodId =
  os.patchMeAuthenticationMethodsAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAuthenticationMethodsAuthenticationMethodIdMicrosoftGraphResetPassword =
  os.postMeAuthenticationMethodsAuthenticationMethodIdMicrosoftGraphResetPassword.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationMicrosoftAuthenticatorMethods =
  os.getMeAuthenticationMicrosoftAuthenticatorMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationMicrosoftAuthenticatorMethodsCount =
  os.getMeAuthenticationMicrosoftAuthenticatorMethodsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodId =
  os.getMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodId =
  os.deleteMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodIdDevice =
  os.getMeAuthenticationMicrosoftAuthenticatorMethodsMicrosoftAuthenticatorAuthenticationMethodIdDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationOperations = os.getMeAuthenticationOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAuthenticationOperations = os.postMeAuthenticationOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationOperationsCount = os.getMeAuthenticationOperationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationOperationsLongRunningOperationId =
  os.getMeAuthenticationOperationsLongRunningOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAuthenticationOperationsLongRunningOperationId =
  os.deleteMeAuthenticationOperationsLongRunningOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAuthenticationOperationsLongRunningOperationId =
  os.patchMeAuthenticationOperationsLongRunningOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationPasswordMethods = os.getMeAuthenticationPasswordMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAuthenticationPasswordMethods = os.postMeAuthenticationPasswordMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationPasswordMethodsCount =
  os.getMeAuthenticationPasswordMethodsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationPasswordMethodsPasswordAuthenticationMethodId =
  os.getMeAuthenticationPasswordMethodsPasswordAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationPhoneMethods = os.getMeAuthenticationPhoneMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeAuthenticationPhoneMethods = os.postMeAuthenticationPhoneMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationPhoneMethodsCount = os.getMeAuthenticationPhoneMethodsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId =
  os.getMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId =
  os.deleteMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId =
  os.patchMeAuthenticationPhoneMethodsPhoneAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAuthenticationPhoneMethodsPhoneAuthenticationMethodIdMicrosoftGraphDisableSmsSignIn =
  os.postMeAuthenticationPhoneMethodsPhoneAuthenticationMethodIdMicrosoftGraphDisableSmsSignIn.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeAuthenticationPhoneMethodsPhoneAuthenticationMethodIdMicrosoftGraphEnableSmsSignIn =
  os.postMeAuthenticationPhoneMethodsPhoneAuthenticationMethodIdMicrosoftGraphEnableSmsSignIn.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationSoftwareOathMethods =
  os.getMeAuthenticationSoftwareOathMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationSoftwareOathMethodsCount =
  os.getMeAuthenticationSoftwareOathMethodsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationSoftwareOathMethodsSoftwareOathAuthenticationMethodId =
  os.getMeAuthenticationSoftwareOathMethodsSoftwareOathAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeAuthenticationSoftwareOathMethodsSoftwareOathAuthenticationMethodId =
  os.deleteMeAuthenticationSoftwareOathMethodsSoftwareOathAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationTemporaryAccessPassMethods =
  os.getMeAuthenticationTemporaryAccessPassMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAuthenticationTemporaryAccessPassMethods =
  os.postMeAuthenticationTemporaryAccessPassMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationTemporaryAccessPassMethodsCount =
  os.getMeAuthenticationTemporaryAccessPassMethodsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationTemporaryAccessPassMethodsTemporaryAccessPassAuthenticationMethodId =
  os.getMeAuthenticationTemporaryAccessPassMethodsTemporaryAccessPassAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeAuthenticationTemporaryAccessPassMethodsTemporaryAccessPassAuthenticationMethodId =
  os.deleteMeAuthenticationTemporaryAccessPassMethodsTemporaryAccessPassAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationWindowsHelloForBusinessMethods =
  os.getMeAuthenticationWindowsHelloForBusinessMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationWindowsHelloForBusinessMethodsCount =
  os.getMeAuthenticationWindowsHelloForBusinessMethodsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodId =
  os.getMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodId =
  os.deleteMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodIdDevice =
  os.getMeAuthenticationWindowsHelloForBusinessMethodsWindowsHelloForBusinessAuthenticationMethodIdDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendar = os.getMeCalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendar = os.patchMeCalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarPermissions = os.getMeCalendarCalendarPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeCalendarCalendarPermissions = os.postMeCalendarCalendarPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarCalendarPermissionsCount =
  os.getMeCalendarCalendarPermissionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarPermissionsCalendarPermissionId =
  os.getMeCalendarCalendarPermissionsCalendarPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarCalendarPermissionsCalendarPermissionId =
  os.deleteMeCalendarCalendarPermissionsCalendarPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarCalendarPermissionsCalendarPermissionId =
  os.patchMeCalendarCalendarPermissionsCalendarPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarView = os.getMeCalendarCalendarView.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarCalendarViewCount = os.getMeCalendarCalendarViewCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarCalendarViewMicrosoftGraphDelta =
  os.getMeCalendarCalendarViewMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventId = os.getMeCalendarCalendarViewEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarCalendarViewEventIdAttachments =
  os.getMeCalendarCalendarViewEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdAttachments =
  os.postMeCalendarCalendarViewEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdAttachmentsCount =
  os.getMeCalendarCalendarViewEventIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdAttachmentsAttachmentId =
  os.getMeCalendarCalendarViewEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarCalendarViewEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarCalendarViewEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdCalendar =
  os.getMeCalendarCalendarViewEventIdCalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdExtensions =
  os.getMeCalendarCalendarViewEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdExtensions =
  os.postMeCalendarCalendarViewEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdExtensionsCount =
  os.getMeCalendarCalendarViewEventIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdExtensionsExtensionId =
  os.getMeCalendarCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarCalendarViewEventIdExtensionsExtensionId =
  os.deleteMeCalendarCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarCalendarViewEventIdExtensionsExtensionId =
  os.patchMeCalendarCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstances =
  os.getMeCalendarCalendarViewEventIdInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesCount =
  os.getMeCalendarCalendarViewEventIdInstancesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarCalendarViewEventIdInstancesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesEventId1 =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesEventId1Attachments =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdInstancesEventId1Attachments =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1Calendar =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesEventId1Extensions =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdInstancesEventId1Extensions =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarCalendarViewEventIdMicrosoftGraphAccept =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphCancel =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphDecline =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphDismissReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphForward =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphSnoozeReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarCalendarViewEventIdMicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdMultiValueExtendedProperties =
  os.getMeCalendarCalendarViewEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdMultiValueExtendedProperties =
  os.postMeCalendarCalendarViewEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdSingleValueExtendedProperties =
  os.getMeCalendarCalendarViewEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarCalendarViewEventIdSingleValueExtendedProperties =
  os.postMeCalendarCalendarViewEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEvents = os.getMeCalendarEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEvents = os.postMeCalendarEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsCount = os.getMeCalendarEventsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsMicrosoftGraphDelta =
  os.getMeCalendarEventsMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventId = os.getMeCalendarEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeCalendarEventsEventId = os.deleteMeCalendarEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeCalendarEventsEventId = os.patchMeCalendarEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarEventsEventIdAttachments =
  os.getMeCalendarEventsEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdAttachments =
  os.postMeCalendarEventsEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdAttachmentsCount =
  os.getMeCalendarEventsEventIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdAttachmentsAttachmentId =
  os.getMeCalendarEventsEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarEventsEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarEventsEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdCalendar = os.getMeCalendarEventsEventIdCalendar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarEventsEventIdExtensions = os.getMeCalendarEventsEventIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeCalendarEventsEventIdExtensions =
  os.postMeCalendarEventsEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdExtensionsCount =
  os.getMeCalendarEventsEventIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdExtensionsExtensionId =
  os.getMeCalendarEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarEventsEventIdExtensionsExtensionId =
  os.deleteMeCalendarEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarEventsEventIdExtensionsExtensionId =
  os.patchMeCalendarEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstances = os.getMeCalendarEventsEventIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarEventsEventIdInstancesCount =
  os.getMeCalendarEventsEventIdInstancesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarEventsEventIdInstancesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1 =
  os.getMeCalendarEventsEventIdInstancesEventId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1Attachments =
  os.getMeCalendarEventsEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdInstancesEventId1Attachments =
  os.postMeCalendarEventsEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarEventsEventIdInstancesEventId1AttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1Calendar =
  os.getMeCalendarEventsEventIdInstancesEventId1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1Extensions =
  os.getMeCalendarEventsEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdInstancesEventId1Extensions =
  os.postMeCalendarEventsEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarEventsEventIdInstancesEventId1ExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarEventsEventIdMicrosoftGraphAccept =
  os.postMeCalendarEventsEventIdMicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphCancel =
  os.postMeCalendarEventsEventIdMicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphDecline =
  os.postMeCalendarEventsEventIdMicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarEventsEventIdMicrosoftGraphDismissReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphForward =
  os.postMeCalendarEventsEventIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarEventsEventIdMicrosoftGraphSnoozeReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarEventsEventIdMicrosoftGraphTentativelyAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdMultiValueExtendedProperties =
  os.getMeCalendarEventsEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdMultiValueExtendedProperties =
  os.postMeCalendarEventsEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarEventsEventIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarEventsEventIdSingleValueExtendedProperties =
  os.getMeCalendarEventsEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarEventsEventIdSingleValueExtendedProperties =
  os.postMeCalendarEventsEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarEventsEventIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarMicrosoftGraphAllowedCalendarSharingRolesUserUser =
  os.getMeCalendarMicrosoftGraphAllowedCalendarSharingRolesUserUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarMicrosoftGraphGetSchedule =
  os.postMeCalendarMicrosoftGraphGetSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarMultiValueExtendedProperties =
  os.getMeCalendarMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarMultiValueExtendedProperties =
  os.postMeCalendarMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarMultiValueExtendedPropertiesCount =
  os.getMeCalendarMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarSingleValueExtendedProperties =
  os.getMeCalendarSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarSingleValueExtendedProperties =
  os.postMeCalendarSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarSingleValueExtendedPropertiesCount =
  os.getMeCalendarSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroups = os.getMeCalendarGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarGroups = os.postMeCalendarGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCount = os.getMeCalendarGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCalendarGroupId = os.getMeCalendarGroupsCalendarGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeCalendarGroupsCalendarGroupId =
  os.deleteMeCalendarGroupsCalendarGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarGroupsCalendarGroupId = os.patchMeCalendarGroupsCalendarGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarGroupsCalendarGroupIdCalendars =
  os.getMeCalendarGroupsCalendarGroupIdCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarGroupsCalendarGroupIdCalendars =
  os.postMeCalendarGroupsCalendarGroupIdCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCalendarGroupIdCalendarsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissions =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissions =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarView =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarView.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewMicrosoftGraphDelta =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachments =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachments =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdCalendar =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdCalendar.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensions =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensions =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstances =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstances.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1 =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Calendar =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Calendar.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphCancel =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDecline =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphForward =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEvents =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEvents =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsMicrosoftGraphDelta =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachments =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachments =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdCalendar =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdCalendar.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensions =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensions =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstances =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstances.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1 =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Calendar =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Calendar.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphCancel =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphDecline =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphForward =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMicrosoftGraphAllowedCalendarSharingRolesUserUser =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMicrosoftGraphAllowedCalendarSharingRolesUserUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMicrosoftGraphGetSchedule =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMicrosoftGraphGetSchedule.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedProperties =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedProperties =
  os.postMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarGroupsCalendarGroupIdCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarView = os.getMeCalendarView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewCount = os.getMeCalendarViewCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewMicrosoftGraphDelta = os.getMeCalendarViewMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarViewEventId = os.getMeCalendarViewEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdAttachments = os.getMeCalendarViewEventIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeCalendarViewEventIdAttachments = os.postMeCalendarViewEventIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarViewEventIdAttachmentsCount =
  os.getMeCalendarViewEventIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdAttachmentsAttachmentId =
  os.getMeCalendarViewEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarViewEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarViewEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdCalendar = os.getMeCalendarViewEventIdCalendar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarViewEventIdExtensions = os.getMeCalendarViewEventIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeCalendarViewEventIdExtensions = os.postMeCalendarViewEventIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarViewEventIdExtensionsCount =
  os.getMeCalendarViewEventIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdExtensionsExtensionId =
  os.getMeCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarViewEventIdExtensionsExtensionId =
  os.deleteMeCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarViewEventIdExtensionsExtensionId =
  os.patchMeCalendarViewEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstances = os.getMeCalendarViewEventIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarViewEventIdInstancesCount =
  os.getMeCalendarViewEventIdInstancesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarViewEventIdInstancesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1 =
  os.getMeCalendarViewEventIdInstancesEventId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1Attachments =
  os.getMeCalendarViewEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdInstancesEventId1Attachments =
  os.postMeCalendarViewEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarViewEventIdInstancesEventId1AttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1Calendar =
  os.getMeCalendarViewEventIdInstancesEventId1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1Extensions =
  os.getMeCalendarViewEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdInstancesEventId1Extensions =
  os.postMeCalendarViewEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarViewEventIdInstancesEventId1ExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarViewEventIdMicrosoftGraphAccept =
  os.postMeCalendarViewEventIdMicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphCancel =
  os.postMeCalendarViewEventIdMicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphDecline =
  os.postMeCalendarViewEventIdMicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarViewEventIdMicrosoftGraphDismissReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphForward =
  os.postMeCalendarViewEventIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarViewEventIdMicrosoftGraphSnoozeReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarViewEventIdMicrosoftGraphTentativelyAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdMultiValueExtendedProperties =
  os.getMeCalendarViewEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdMultiValueExtendedProperties =
  os.postMeCalendarViewEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarViewEventIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarViewEventIdSingleValueExtendedProperties =
  os.getMeCalendarViewEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarViewEventIdSingleValueExtendedProperties =
  os.postMeCalendarViewEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarViewEventIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendars = os.getMeCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendars = os.postMeCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCount = os.getMeCalendarsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarId = os.getMeCalendarsCalendarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarsCalendarId = os.deleteMeCalendarsCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeCalendarsCalendarId = os.patchMeCalendarsCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarsCalendarIdCalendarPermissions =
  os.getMeCalendarsCalendarIdCalendarPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdCalendarPermissions =
  os.postMeCalendarsCalendarIdCalendarPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarPermissionsCount =
  os.getMeCalendarsCalendarIdCalendarPermissionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.getMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.deleteMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId =
  os.patchMeCalendarsCalendarIdCalendarPermissionsCalendarPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarView = os.getMeCalendarsCalendarIdCalendarView.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarsCalendarIdCalendarViewCount =
  os.getMeCalendarsCalendarIdCalendarViewCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewMicrosoftGraphDelta =
  os.getMeCalendarsCalendarIdCalendarViewMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventId =
  os.getMeCalendarsCalendarIdCalendarViewEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdAttachments =
  os.getMeCalendarsCalendarIdCalendarViewEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdCalendarViewEventIdAttachments =
  os.postMeCalendarsCalendarIdCalendarViewEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdAttachmentsCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarsCalendarIdCalendarViewEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdCalendar =
  os.getMeCalendarsCalendarIdCalendarViewEventIdCalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdExtensions =
  os.getMeCalendarsCalendarIdCalendarViewEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdCalendarViewEventIdExtensions =
  os.postMeCalendarsCalendarIdCalendarViewEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdExtensionsCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstances =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1 =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Calendar =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Calendar.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphAccept =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphCancel =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDecline =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphForward =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties =
  os.getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties =
  os.postMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties =
  os.getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties =
  os.postMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdCalendarViewEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEvents = os.getMeCalendarsCalendarIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeCalendarsCalendarIdEvents = os.postMeCalendarsCalendarIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarsCalendarIdEventsCount = os.getMeCalendarsCalendarIdEventsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCalendarsCalendarIdEventsMicrosoftGraphDelta =
  os.getMeCalendarsCalendarIdEventsMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventId =
  os.getMeCalendarsCalendarIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarsCalendarIdEventsEventId =
  os.deleteMeCalendarsCalendarIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarsCalendarIdEventsEventId =
  os.patchMeCalendarsCalendarIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdAttachments =
  os.getMeCalendarsCalendarIdEventsEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdAttachments =
  os.postMeCalendarsCalendarIdEventsEventIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdAttachmentsCount =
  os.getMeCalendarsCalendarIdEventsEventIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarsCalendarIdEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId =
  os.getMeCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId =
  os.deleteMeCalendarsCalendarIdEventsEventIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdCalendar =
  os.getMeCalendarsCalendarIdEventsEventIdCalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdExtensions =
  os.getMeCalendarsCalendarIdEventsEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdExtensions =
  os.postMeCalendarsCalendarIdEventsEventIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdExtensionsCount =
  os.getMeCalendarsCalendarIdEventsEventIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.getMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.deleteMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId =
  os.patchMeCalendarsCalendarIdEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdInstances =
  os.getMeCalendarsCalendarIdEventsEventIdInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdInstancesCount =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdInstancesMicrosoftGraphDelta =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1 =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1Attachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsCount =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Calendar =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1Extensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsCount =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDecline.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphAccept =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphCancel =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphDecline =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphDismissReminder =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphForward =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphSnoozeReminder =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphTentativelyAccept =
  os.postMeCalendarsCalendarIdEventsEventIdMicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties =
  os.getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties =
  os.postMeCalendarsCalendarIdEventsEventIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties =
  os.getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties =
  os.postMeCalendarsCalendarIdEventsEventIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdMicrosoftGraphAllowedCalendarSharingRolesUserUser =
  os.getMeCalendarsCalendarIdMicrosoftGraphAllowedCalendarSharingRolesUserUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeCalendarsCalendarIdMicrosoftGraphGetSchedule =
  os.postMeCalendarsCalendarIdMicrosoftGraphGetSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdMultiValueExtendedProperties =
  os.getMeCalendarsCalendarIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdMultiValueExtendedProperties =
  os.postMeCalendarsCalendarIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdMultiValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCalendarsCalendarIdSingleValueExtendedProperties =
  os.getMeCalendarsCalendarIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeCalendarsCalendarIdSingleValueExtendedProperties =
  os.postMeCalendarsCalendarIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdSingleValueExtendedPropertiesCount =
  os.getMeCalendarsCalendarIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeCalendarsCalendarIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChats = os.getMeChats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChats = os.postMeChats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsCount = os.getMeChatsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsMicrosoftGraphGetAllMessages =
  os.getMeChatsMicrosoftGraphGetAllMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatId = os.getMeChatsChatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatId = os.deleteMeChatsChatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatId = os.patchMeChatsChatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdInstalledApps = os.getMeChatsChatIdInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeChatsChatIdInstalledApps = os.postMeChatsChatIdInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdInstalledAppsCount = os.getMeChatsChatIdInstalledAppsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdInstalledAppsTeamsAppInstallationId =
  os.getMeChatsChatIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatIdInstalledAppsTeamsAppInstallationId =
  os.deleteMeChatsChatIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdInstalledAppsTeamsAppInstallationId =
  os.patchMeChatsChatIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade =
  os.postMeChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp =
  os.getMeChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition =
  os.getMeChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdLastMessagePreview = os.getMeChatsChatIdLastMessagePreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeChatsChatIdLastMessagePreview =
  os.deleteMeChatsChatIdLastMessagePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdLastMessagePreview = os.patchMeChatsChatIdLastMessagePreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdMembers = os.getMeChatsChatIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMembers = os.postMeChatsChatIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMembersCount = os.getMeChatsChatIdMembersCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeChatsChatIdMembersMicrosoftGraphAdd =
  os.postMeChatsChatIdMembersMicrosoftGraphAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMembersConversationMemberId =
  os.getMeChatsChatIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatIdMembersConversationMemberId =
  os.deleteMeChatsChatIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdMembersConversationMemberId =
  os.patchMeChatsChatIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessages = os.getMeChatsChatIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMessages = os.postMeChatsChatIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdMessagesCount = os.getMeChatsChatIdMessagesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdMessagesMicrosoftGraphDelta =
  os.getMeChatsChatIdMessagesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageId =
  os.getMeChatsChatIdMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatIdMessagesChatMessageId =
  os.deleteMeChatsChatIdMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdMessagesChatMessageId =
  os.patchMeChatsChatIdMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdHostedContents =
  os.getMeChatsChatIdMessagesChatMessageIdHostedContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMessagesChatMessageIdHostedContents =
  os.postMeChatsChatIdMessagesChatMessageIdHostedContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdHostedContentsCount =
  os.getMeChatsChatIdMessagesChatMessageIdHostedContentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.getMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.deleteMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.patchMeChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete =
  os.postMeChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete =
  os.postMeChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdMessagesChatMessageIdReplies =
  os.getMeChatsChatIdMessagesChatMessageIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMessagesChatMessageIdReplies =
  os.postMeChatsChatIdMessagesChatMessageIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdRepliesCount =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.deleteMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.patchMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.getMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.deleteMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.patchMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete =
  os.postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os.postMeChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeChatsChatIdMicrosoftGraphHideForUser =
  os.postMeChatsChatIdMicrosoftGraphHideForUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMicrosoftGraphMarkChatReadForUser =
  os.postMeChatsChatIdMicrosoftGraphMarkChatReadForUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMicrosoftGraphMarkChatUnreadForUser =
  os.postMeChatsChatIdMicrosoftGraphMarkChatUnreadForUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMicrosoftGraphSendActivityNotification =
  os.postMeChatsChatIdMicrosoftGraphSendActivityNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdMicrosoftGraphUnhideForUser =
  os.postMeChatsChatIdMicrosoftGraphUnhideForUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdPinnedMessages = os.getMeChatsChatIdPinnedMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeChatsChatIdPinnedMessages = os.postMeChatsChatIdPinnedMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdPinnedMessagesCount = os.getMeChatsChatIdPinnedMessagesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId =
  os.getMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId =
  os.deleteMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId =
  os.patchMeChatsChatIdPinnedMessagesPinnedChatMessageInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage =
  os.getMeChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdTabs = os.getMeChatsChatIdTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeChatsChatIdTabs = os.postMeChatsChatIdTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeChatsChatIdTabsCount = os.getMeChatsChatIdTabsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdTabsTeamsTabId = os.getMeChatsChatIdTabsTeamsTabId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeChatsChatIdTabsTeamsTabId = os.deleteMeChatsChatIdTabsTeamsTabId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeChatsChatIdTabsTeamsTabId = os.patchMeChatsChatIdTabsTeamsTabId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeChatsChatIdTabsTeamsTabIdTeamsApp =
  os.getMeChatsChatIdTabsTeamsTabIdTeamsApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFolders = os.getMeContactFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactFolders = os.postMeContactFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersCount = os.getMeContactFoldersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersMicrosoftGraphDelta =
  os.getMeContactFoldersMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderId = os.getMeContactFoldersContactFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeContactFoldersContactFolderId =
  os.deleteMeContactFoldersContactFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeContactFoldersContactFolderId = os.patchMeContactFoldersContactFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeContactFoldersContactFolderIdChildFolders =
  os.getMeContactFoldersContactFolderIdChildFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactFoldersContactFolderIdChildFolders =
  os.postMeContactFoldersContactFolderIdChildFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdChildFoldersCount =
  os.getMeContactFoldersContactFolderIdChildFoldersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdChildFoldersMicrosoftGraphDelta =
  os.getMeContactFoldersContactFolderIdChildFoldersMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1 =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1 =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1 =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1Contacts =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1Contacts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1Contacts =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1Contacts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsMicrosoftGraphDelta =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensions =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensions =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhoto =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhoto.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhoto =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhoto.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhotoValue =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhotoValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhotoValue =
  os.putMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdPhotoValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1ContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdChildFoldersContactFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContacts =
  os.getMeContactFoldersContactFolderIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactFoldersContactFolderIdContacts =
  os.postMeContactFoldersContactFolderIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsCount =
  os.getMeContactFoldersContactFolderIdContactsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsMicrosoftGraphDelta =
  os.getMeContactFoldersContactFolderIdContactsMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsContactId =
  os.getMeContactFoldersContactFolderIdContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeContactFoldersContactFolderIdContactsContactId =
  os.deleteMeContactFoldersContactFolderIdContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeContactFoldersContactFolderIdContactsContactId =
  os.patchMeContactFoldersContactFolderIdContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsContactIdExtensions =
  os.getMeContactFoldersContactFolderIdContactsContactIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactFoldersContactFolderIdContactsContactIdExtensions =
  os.postMeContactFoldersContactFolderIdContactsContactIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsContactIdExtensionsCount =
  os.getMeContactFoldersContactFolderIdContactsContactIdExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId =
  os.getMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId =
  os.deleteMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId =
  os.patchMeContactFoldersContactFolderIdContactsContactIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdPhoto =
  os.getMeContactFoldersContactFolderIdContactsContactIdPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeContactFoldersContactFolderIdContactsContactIdPhoto =
  os.patchMeContactFoldersContactFolderIdContactsContactIdPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsContactIdPhotoValue =
  os.getMeContactFoldersContactFolderIdContactsContactIdPhotoValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeContactFoldersContactFolderIdContactsContactIdPhotoValue =
  os.putMeContactFoldersContactFolderIdContactsContactIdPhotoValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdMultiValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactFoldersContactFolderIdMultiValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdMultiValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdSingleValueExtendedProperties =
  os.getMeContactFoldersContactFolderIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeContactFoldersContactFolderIdSingleValueExtendedProperties =
  os.postMeContactFoldersContactFolderIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdSingleValueExtendedPropertiesCount =
  os.getMeContactFoldersContactFolderIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeContactFoldersContactFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContacts = os.getMeContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContacts = os.postMeContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsCount = os.getMeContactsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsMicrosoftGraphDelta = os.getMeContactsMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeContactsContactId = os.getMeContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeContactsContactId = os.deleteMeContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeContactsContactId = os.patchMeContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdExtensions = os.getMeContactsContactIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeContactsContactIdExtensions = os.postMeContactsContactIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeContactsContactIdExtensionsCount =
  os.getMeContactsContactIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdExtensionsExtensionId =
  os.getMeContactsContactIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeContactsContactIdExtensionsExtensionId =
  os.deleteMeContactsContactIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeContactsContactIdExtensionsExtensionId =
  os.patchMeContactsContactIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdMultiValueExtendedProperties =
  os.getMeContactsContactIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactsContactIdMultiValueExtendedProperties =
  os.postMeContactsContactIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdMultiValueExtendedPropertiesCount =
  os.getMeContactsContactIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeContactsContactIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeContactsContactIdPhoto = os.getMeContactsContactIdPhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeContactsContactIdPhoto = os.patchMeContactsContactIdPhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeContactsContactIdPhotoValue = os.getMeContactsContactIdPhotoValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeContactsContactIdPhotoValue = os.putMeContactsContactIdPhotoValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeContactsContactIdSingleValueExtendedProperties =
  os.getMeContactsContactIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeContactsContactIdSingleValueExtendedProperties =
  os.postMeContactsContactIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdSingleValueExtendedPropertiesCount =
  os.getMeContactsContactIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeContactsContactIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeCreatedObjects = os.getMeCreatedObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCreatedObjectsCount = os.getMeCreatedObjectsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCreatedObjectsMicrosoftGraphServicePrincipal =
  os.getMeCreatedObjectsMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCreatedObjectsMicrosoftGraphServicePrincipalCount =
  os.getMeCreatedObjectsMicrosoftGraphServicePrincipalCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCreatedObjectsDirectoryObjectId = os.getMeCreatedObjectsDirectoryObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getMeCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeDeviceManagementTroubleshootingEvents =
  os.getMeDeviceManagementTroubleshootingEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeDeviceManagementTroubleshootingEvents =
  os.postMeDeviceManagementTroubleshootingEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDeviceManagementTroubleshootingEventsCount =
  os.getMeDeviceManagementTroubleshootingEventsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId =
  os.getMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId =
  os.deleteMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId =
  os.patchMeDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeDirectReports = os.getMeDirectReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsCount = os.getMeDirectReportsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsMicrosoftGraphOrgContact =
  os.getMeDirectReportsMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsMicrosoftGraphOrgContactCount =
  os.getMeDirectReportsMicrosoftGraphOrgContactCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsMicrosoftGraphUser = os.getMeDirectReportsMicrosoftGraphUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeDirectReportsMicrosoftGraphUserCount =
  os.getMeDirectReportsMicrosoftGraphUserCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsDirectoryObjectId = os.getMeDirectReportsDirectoryObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getMeDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDirectReportsDirectoryObjectIdMicrosoftGraphUser =
  os.getMeDirectReportsDirectoryObjectIdMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDrive = os.getMeDrive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDrives = os.getMeDrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDrivesCount = os.getMeDrivesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeDrivesDriveId = os.getMeDrivesDriveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEvents = os.getMeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEvents = os.postMeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsCount = os.getMeEventsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsMicrosoftGraphDelta = os.getMeEventsMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventId = os.getMeEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeEventsEventId = os.deleteMeEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeEventsEventId = os.patchMeEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdAttachments = os.getMeEventsEventIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeEventsEventIdAttachments = os.postMeEventsEventIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdAttachmentsCount = os.getMeEventsEventIdAttachmentsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeEventsEventIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdAttachmentsAttachmentId =
  os.getMeEventsEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeEventsEventIdAttachmentsAttachmentId =
  os.deleteMeEventsEventIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdCalendar = os.getMeEventsEventIdCalendar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdExtensions = os.getMeEventsEventIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeEventsEventIdExtensions = os.postMeEventsEventIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdExtensionsCount = os.getMeEventsEventIdExtensionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdExtensionsExtensionId =
  os.getMeEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeEventsEventIdExtensionsExtensionId =
  os.deleteMeEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeEventsEventIdExtensionsExtensionId =
  os.patchMeEventsEventIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstances = os.getMeEventsEventIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdInstancesCount = os.getMeEventsEventIdInstancesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdInstancesMicrosoftGraphDelta =
  os.getMeEventsEventIdInstancesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1 = os.getMeEventsEventIdInstancesEventId1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeEventsEventIdInstancesEventId1Attachments =
  os.getMeEventsEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1Attachments =
  os.postMeEventsEventIdInstancesEventId1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1AttachmentsCount =
  os.getMeEventsEventIdInstancesEventId1AttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeEventsEventIdInstancesEventId1AttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.getMeEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeEventsEventIdInstancesEventId1AttachmentsAttachmentId =
  os.deleteMeEventsEventIdInstancesEventId1AttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1Calendar =
  os.getMeEventsEventIdInstancesEventId1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1Extensions =
  os.getMeEventsEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1Extensions =
  os.postMeEventsEventIdInstancesEventId1Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1ExtensionsCount =
  os.getMeEventsEventIdInstancesEventId1ExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.getMeEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.deleteMeEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeEventsEventIdInstancesEventId1ExtensionsExtensionId =
  os.patchMeEventsEventIdInstancesEventId1ExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphAccept =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphCancel =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphDecline =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphDismissReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphForward =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphSnoozeReminder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept =
  os.postMeEventsEventIdInstancesEventId1MicrosoftGraphTentativelyAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.getMeEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeEventsEventIdInstancesEventId1MultiValueExtendedProperties =
  os.postMeEventsEventIdInstancesEventId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount =
  os.getMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeEventsEventIdInstancesEventId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.getMeEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeEventsEventIdInstancesEventId1SingleValueExtendedProperties =
  os.postMeEventsEventIdInstancesEventId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount =
  os.getMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeEventsEventIdInstancesEventId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeEventsEventIdMicrosoftGraphAccept =
  os.postMeEventsEventIdMicrosoftGraphAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphCancel =
  os.postMeEventsEventIdMicrosoftGraphCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphDecline =
  os.postMeEventsEventIdMicrosoftGraphDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphDismissReminder =
  os.postMeEventsEventIdMicrosoftGraphDismissReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphForward =
  os.postMeEventsEventIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphSnoozeReminder =
  os.postMeEventsEventIdMicrosoftGraphSnoozeReminder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMicrosoftGraphTentativelyAccept =
  os.postMeEventsEventIdMicrosoftGraphTentativelyAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdMultiValueExtendedProperties =
  os.getMeEventsEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdMultiValueExtendedProperties =
  os.postMeEventsEventIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdMultiValueExtendedPropertiesCount =
  os.getMeEventsEventIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeEventsEventIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeEventsEventIdSingleValueExtendedProperties =
  os.getMeEventsEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeEventsEventIdSingleValueExtendedProperties =
  os.postMeEventsEventIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdSingleValueExtendedPropertiesCount =
  os.getMeEventsEventIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeEventsEventIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeExtensions = os.getMeExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeExtensions = os.postMeExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeExtensionsCount = os.getMeExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeExtensionsExtensionId = os.getMeExtensionsExtensionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeExtensionsExtensionId = os.deleteMeExtensionsExtensionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeExtensionsExtensionId = os.patchMeExtensionsExtensionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeFollowedSites = os.getMeFollowedSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowedSitesCount = os.getMeFollowedSitesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowedSitesSiteId = os.getMeFollowedSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInferenceClassification = os.getMeInferenceClassification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeInferenceClassification = os.patchMeInferenceClassification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeInferenceClassificationOverrides =
  os.getMeInferenceClassificationOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeInferenceClassificationOverrides =
  os.postMeInferenceClassificationOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInferenceClassificationOverridesCount =
  os.getMeInferenceClassificationOverridesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInferenceClassificationOverridesInferenceClassificationOverrideId =
  os.getMeInferenceClassificationOverridesInferenceClassificationOverrideId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeInferenceClassificationOverridesInferenceClassificationOverrideId =
  os.deleteMeInferenceClassificationOverridesInferenceClassificationOverrideId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeInferenceClassificationOverridesInferenceClassificationOverrideId =
  os.patchMeInferenceClassificationOverridesInferenceClassificationOverrideId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeInsights = os.getMeInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeInsights = os.deleteMeInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeInsights = os.patchMeInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsShared = os.getMeInsightsShared.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeInsightsShared = os.postMeInsightsShared.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsSharedCount = os.getMeInsightsSharedCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsSharedSharedInsightId = os.getMeInsightsSharedSharedInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeInsightsSharedSharedInsightId =
  os.deleteMeInsightsSharedSharedInsightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeInsightsSharedSharedInsightId = os.patchMeInsightsSharedSharedInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeInsightsSharedSharedInsightIdLastSharedMethod =
  os.getMeInsightsSharedSharedInsightIdLastSharedMethod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsSharedSharedInsightIdResource =
  os.getMeInsightsSharedSharedInsightIdResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsTrending = os.getMeInsightsTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeInsightsTrending = os.postMeInsightsTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsTrendingCount = os.getMeInsightsTrendingCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeInsightsTrendingTrendingId = os.getMeInsightsTrendingTrendingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeInsightsTrendingTrendingId = os.deleteMeInsightsTrendingTrendingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeInsightsTrendingTrendingId = os.patchMeInsightsTrendingTrendingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeInsightsTrendingTrendingIdResource =
  os.getMeInsightsTrendingTrendingIdResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsUsed = os.getMeInsightsUsed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeInsightsUsed = os.postMeInsightsUsed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsUsedCount = os.getMeInsightsUsedCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInsightsUsedUsedInsightId = os.getMeInsightsUsedUsedInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeInsightsUsedUsedInsightId = os.deleteMeInsightsUsedUsedInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeInsightsUsedUsedInsightId = os.patchMeInsightsUsedUsedInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeInsightsUsedUsedInsightIdResource =
  os.getMeInsightsUsedUsedInsightIdResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeams = os.getMeJoinedTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeams = os.postMeJoinedTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsCount = os.getMeJoinedTeamsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsMicrosoftGraphGetAllMessages =
  os.getMeJoinedTeamsMicrosoftGraphGetAllMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamId = os.getMeJoinedTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamId = os.deleteMeJoinedTeamsTeamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeJoinedTeamsTeamId = os.patchMeJoinedTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdAllChannels = os.getMeJoinedTeamsTeamIdAllChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdAllChannelsCount =
  os.getMeJoinedTeamsTeamIdAllChannelsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdAllChannelsChannelId =
  os.getMeJoinedTeamsTeamIdAllChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannels = os.getMeJoinedTeamsTeamIdChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdChannels = os.postMeJoinedTeamsTeamIdChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdChannelsCount = os.getMeJoinedTeamsTeamIdChannelsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdChannelsMicrosoftGraphGetAllMessages =
  os.getMeJoinedTeamsTeamIdChannelsMicrosoftGraphGetAllMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelId =
  os.getMeJoinedTeamsTeamIdChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdChannelsChannelId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdChannelsChannelId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdFilesFolder =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdFilesFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdFilesFolderContent =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdFilesFolderContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeJoinedTeamsTeamIdChannelsChannelIdFilesFolderContent =
  os.putMeJoinedTeamsTeamIdChannelsChannelIdFilesFolderContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdMembers =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdChannelsChannelIdMembers =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdMembersCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMembersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessages =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessages =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeams =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeams =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdChannelsChannelIdTabs =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdChannelsChannelIdTabs =
  os.postMeJoinedTeamsTeamIdChannelsChannelIdTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdTabsCount =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdTabsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId =
  os.deleteMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId =
  os.patchMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp =
  os.getMeJoinedTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdGroup = os.getMeJoinedTeamsTeamIdGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdIncomingChannels =
  os.getMeJoinedTeamsTeamIdIncomingChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdIncomingChannelsCount =
  os.getMeJoinedTeamsTeamIdIncomingChannelsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdIncomingChannelsChannelId =
  os.getMeJoinedTeamsTeamIdIncomingChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdInstalledApps = os.getMeJoinedTeamsTeamIdInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdInstalledApps = os.postMeJoinedTeamsTeamIdInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdInstalledAppsCount =
  os.getMeJoinedTeamsTeamIdInstalledAppsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId =
  os.getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId =
  os.deleteMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId =
  os.patchMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade =
  os.postMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp =
  os.getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition =
  os.getMeJoinedTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdMembers = os.getMeJoinedTeamsTeamIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdMembers = os.postMeJoinedTeamsTeamIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdMembersCount = os.getMeJoinedTeamsTeamIdMembersCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdMembersMicrosoftGraphAdd =
  os.postMeJoinedTeamsTeamIdMembersMicrosoftGraphAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdMembersConversationMemberId =
  os.getMeJoinedTeamsTeamIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdMembersConversationMemberId =
  os.deleteMeJoinedTeamsTeamIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdMembersConversationMemberId =
  os.patchMeJoinedTeamsTeamIdMembersConversationMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdMicrosoftGraphArchive =
  os.postMeJoinedTeamsTeamIdMicrosoftGraphArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdMicrosoftGraphClone =
  os.postMeJoinedTeamsTeamIdMicrosoftGraphClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdMicrosoftGraphCompleteMigration =
  os.postMeJoinedTeamsTeamIdMicrosoftGraphCompleteMigration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdMicrosoftGraphSendActivityNotification =
  os.postMeJoinedTeamsTeamIdMicrosoftGraphSendActivityNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdMicrosoftGraphUnarchive =
  os.postMeJoinedTeamsTeamIdMicrosoftGraphUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdOperations = os.getMeJoinedTeamsTeamIdOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdOperations = os.postMeJoinedTeamsTeamIdOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdOperationsCount =
  os.getMeJoinedTeamsTeamIdOperationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId =
  os.getMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId =
  os.deleteMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId =
  os.patchMeJoinedTeamsTeamIdOperationsTeamsAsyncOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPhoto = os.getMeJoinedTeamsTeamIdPhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeJoinedTeamsTeamIdPhoto = os.deleteMeJoinedTeamsTeamIdPhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeJoinedTeamsTeamIdPhoto = os.patchMeJoinedTeamsTeamIdPhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdPhotoValue = os.getMeJoinedTeamsTeamIdPhotoValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeJoinedTeamsTeamIdPhotoValue = os.putMeJoinedTeamsTeamIdPhotoValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdPrimaryChannel = os.getMeJoinedTeamsTeamIdPrimaryChannel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeJoinedTeamsTeamIdPrimaryChannel =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdPrimaryChannel =
  os.patchMeJoinedTeamsTeamIdPrimaryChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelFilesFolder =
  os.getMeJoinedTeamsTeamIdPrimaryChannelFilesFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelFilesFolderContent =
  os.getMeJoinedTeamsTeamIdPrimaryChannelFilesFolderContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeJoinedTeamsTeamIdPrimaryChannelFilesFolderContent =
  os.putMeJoinedTeamsTeamIdPrimaryChannelFilesFolderContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMembers =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdPrimaryChannelMembers =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMembersCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMembersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessages =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdPrimaryChannelMessages =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName =
  os.getMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail =
  os.postMeJoinedTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeams =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeams =
  os.postMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdPrimaryChannelTabs =
  os.getMeJoinedTeamsTeamIdPrimaryChannelTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdPrimaryChannelTabs =
  os.postMeJoinedTeamsTeamIdPrimaryChannelTabs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelTabsCount =
  os.getMeJoinedTeamsTeamIdPrimaryChannelTabsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId =
  os.getMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId =
  os.deleteMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId =
  os.patchMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp =
  os.getMeJoinedTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdSchedule = os.getMeJoinedTeamsTeamIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeJoinedTeamsTeamIdSchedule = os.putMeJoinedTeamsTeamIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeJoinedTeamsTeamIdSchedule = os.deleteMeJoinedTeamsTeamIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdScheduleMicrosoftGraphShare =
  os.postMeJoinedTeamsTeamIdScheduleMicrosoftGraphShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOfferShiftRequests =
  os.getMeJoinedTeamsTeamIdScheduleOfferShiftRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleOfferShiftRequests =
  os.postMeJoinedTeamsTeamIdScheduleOfferShiftRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOfferShiftRequestsCount =
  os.getMeJoinedTeamsTeamIdScheduleOfferShiftRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId =
  os.getMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId =
  os.deleteMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId =
  os.patchMeJoinedTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequests =
  os.getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequests =
  os.postMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsCount =
  os.getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId =
  os.getMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId =
  os.deleteMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId =
  os.patchMeJoinedTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdScheduleOpenShifts =
  os.getMeJoinedTeamsTeamIdScheduleOpenShifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleOpenShifts =
  os.postMeJoinedTeamsTeamIdScheduleOpenShifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOpenShiftsCount =
  os.getMeJoinedTeamsTeamIdScheduleOpenShiftsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId =
  os.getMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId =
  os.deleteMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId =
  os.patchMeJoinedTeamsTeamIdScheduleOpenShiftsOpenShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSchedulingGroups =
  os.getMeJoinedTeamsTeamIdScheduleSchedulingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleSchedulingGroups =
  os.postMeJoinedTeamsTeamIdScheduleSchedulingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSchedulingGroupsCount =
  os.getMeJoinedTeamsTeamIdScheduleSchedulingGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId =
  os.getMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId =
  os.deleteMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId =
  os.patchMeJoinedTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdScheduleShifts = os.getMeJoinedTeamsTeamIdScheduleShifts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdScheduleShifts =
  os.postMeJoinedTeamsTeamIdScheduleShifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleShiftsCount =
  os.getMeJoinedTeamsTeamIdScheduleShiftsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleShiftsShiftId =
  os.getMeJoinedTeamsTeamIdScheduleShiftsShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdScheduleShiftsShiftId =
  os.deleteMeJoinedTeamsTeamIdScheduleShiftsShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdScheduleShiftsShiftId =
  os.patchMeJoinedTeamsTeamIdScheduleShiftsShiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequests =
  os.getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequests =
  os.postMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsCount =
  os.getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId =
  os.getMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId =
  os.deleteMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId =
  os.patchMeJoinedTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdScheduleTimeOffReasons =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffReasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleTimeOffReasons =
  os.postMeJoinedTeamsTeamIdScheduleTimeOffReasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimeOffReasonsCount =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffReasonsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId =
  os.deleteMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId =
  os.patchMeJoinedTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimeOffRequests =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleTimeOffRequests =
  os.postMeJoinedTeamsTeamIdScheduleTimeOffRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimeOffRequestsCount =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId =
  os.getMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId =
  os.deleteMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId =
  os.patchMeJoinedTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdScheduleTimesOff =
  os.getMeJoinedTeamsTeamIdScheduleTimesOff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdScheduleTimesOff =
  os.postMeJoinedTeamsTeamIdScheduleTimesOff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimesOffCount =
  os.getMeJoinedTeamsTeamIdScheduleTimesOffCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId =
  os.getMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId =
  os.deleteMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId =
  os.patchMeJoinedTeamsTeamIdScheduleTimesOffTimeOffId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdTags = os.getMeJoinedTeamsTeamIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeJoinedTeamsTeamIdTags = os.postMeJoinedTeamsTeamIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdTagsCount = os.getMeJoinedTeamsTeamIdTagsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeJoinedTeamsTeamIdTagsTeamworkTagId =
  os.getMeJoinedTeamsTeamIdTagsTeamworkTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeJoinedTeamsTeamIdTagsTeamworkTagId =
  os.deleteMeJoinedTeamsTeamIdTagsTeamworkTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeJoinedTeamsTeamIdTagsTeamworkTagId =
  os.patchMeJoinedTeamsTeamIdTagsTeamworkTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembers =
  os.getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeJoinedTeamsTeamIdTagsTeamworkTagIdMembers =
  os.postMeJoinedTeamsTeamIdTagsTeamworkTagIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersCount =
  os.getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId =
  os.getMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId =
  os.deleteMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId =
  os.patchMeJoinedTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeJoinedTeamsTeamIdTemplate = os.getMeJoinedTeamsTeamIdTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeLicenseDetails = os.getMeLicenseDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeLicenseDetails = os.postMeLicenseDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeLicenseDetailsCount = os.getMeLicenseDetailsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeLicenseDetailsLicenseDetailsId = os.getMeLicenseDetailsLicenseDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeLicenseDetailsLicenseDetailsId =
  os.deleteMeLicenseDetailsLicenseDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeLicenseDetailsLicenseDetailsId =
  os.patchMeLicenseDetailsLicenseDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFolders = os.getMeMailFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFolders = os.postMeMailFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersCount = os.getMeMailFoldersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMicrosoftGraphDelta = os.getMeMailFoldersMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMailFoldersMailFolderId = os.getMeMailFoldersMailFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeMailFoldersMailFolderId = os.deleteMeMailFoldersMailFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeMailFoldersMailFolderId = os.patchMeMailFoldersMailFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMailFoldersMailFolderIdChildFolders =
  os.getMeMailFoldersMailFolderIdChildFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdChildFolders =
  os.postMeMailFoldersMailFolderIdChildFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdChildFoldersCount =
  os.getMeMailFoldersMailFolderIdChildFoldersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdChildFoldersMicrosoftGraphDelta =
  os.getMeMailFoldersMailFolderIdChildFoldersMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1 =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1 =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1 =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRules =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRules =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessageRulesMessageRuleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1Messages =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1Messages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1Messages =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1Messages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMicrosoftGraphDelta =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMicrosoftGraphDelta.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdValue =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdValue =
  os.putMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachments =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachments =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsAttachmentId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsAttachmentId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensions =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensions =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCopy =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCopy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateForward =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateReply =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateReply.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateReplyAll =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphCreateReplyAll.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphForward =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphMove =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphMove.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphReply =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphReply.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphReplyAll =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphReplyAll.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphSend =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMicrosoftGraphSend.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MicrosoftGraphCopy =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MicrosoftGraphCopy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MicrosoftGraphMove =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MicrosoftGraphMove.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1MultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdChildFoldersMailFolderId1SingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessageRules =
  os.getMeMailFoldersMailFolderIdMessageRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMessageRules =
  os.postMeMailFoldersMailFolderIdMessageRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessageRulesCount =
  os.getMeMailFoldersMailFolderIdMessageRulesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessageRulesMessageRuleId =
  os.getMeMailFoldersMailFolderIdMessageRulesMessageRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMailFoldersMailFolderIdMessageRulesMessageRuleId =
  os.deleteMeMailFoldersMailFolderIdMessageRulesMessageRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeMailFoldersMailFolderIdMessageRulesMessageRuleId =
  os.patchMeMailFoldersMailFolderIdMessageRulesMessageRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessages = os.getMeMailFoldersMailFolderIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMailFoldersMailFolderIdMessages =
  os.postMeMailFoldersMailFolderIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesCount =
  os.getMeMailFoldersMailFolderIdMessagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMicrosoftGraphDelta =
  os.getMeMailFoldersMailFolderIdMessagesMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageId =
  os.getMeMailFoldersMailFolderIdMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMailFoldersMailFolderIdMessagesMessageId =
  os.deleteMeMailFoldersMailFolderIdMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeMailFoldersMailFolderIdMessagesMessageId =
  os.patchMeMailFoldersMailFolderIdMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageIdValue =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeMailFoldersMailFolderIdMessagesMessageIdValue =
  os.putMeMailFoldersMailFolderIdMessagesMessageIdValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageIdAttachments =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMessagesMessageIdAttachments =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsCount =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsAttachmentId =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsAttachmentId =
  os.deleteMeMailFoldersMailFolderIdMessagesMessageIdAttachmentsAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdExtensions =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMessagesMessageIdExtensions =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageIdExtensionsCount =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId =
  os.deleteMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId =
  os.patchMeMailFoldersMailFolderIdMessagesMessageIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCopy =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCopy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateForward =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateReply =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateReply.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateReplyAll =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphCreateReplyAll.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphForward =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphForward.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphMove =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphMove.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphReply =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphReply.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphReplyAll =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphReplyAll.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphSend =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMicrosoftGraphSend.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMailFoldersMailFolderIdMicrosoftGraphCopy =
  os.postMeMailFoldersMailFolderIdMicrosoftGraphCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMicrosoftGraphMove =
  os.postMeMailFoldersMailFolderIdMicrosoftGraphMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMultiValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdMultiValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMultiValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMailFoldersMailFolderIdSingleValueExtendedProperties =
  os.getMeMailFoldersMailFolderIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMailFoldersMailFolderIdSingleValueExtendedProperties =
  os.postMeMailFoldersMailFolderIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdSingleValueExtendedPropertiesCount =
  os.getMeMailFoldersMailFolderIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeMailFoldersMailFolderIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeManagedAppRegistrations = os.getMeManagedAppRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeManagedAppRegistrationsCount = os.getMeManagedAppRegistrationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeManagedAppRegistrationsManagedAppRegistrationId =
  os.getMeManagedAppRegistrationsManagedAppRegistrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevices = os.getMeManagedDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevices = os.postMeManagedDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevicesCount = os.getMeManagedDevicesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevicesManagedDeviceId = os.getMeManagedDevicesManagedDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeManagedDevicesManagedDeviceId =
  os.deleteMeManagedDevicesManagedDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeManagedDevicesManagedDeviceId = os.patchMeManagedDevicesManagedDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeManagedDevicesManagedDeviceIdDeviceCategory =
  os.getMeManagedDevicesManagedDeviceIdDeviceCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeManagedDevicesManagedDeviceIdDeviceCategory =
  os.deleteMeManagedDevicesManagedDeviceIdDeviceCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeManagedDevicesManagedDeviceIdDeviceCategory =
  os.patchMeManagedDevicesManagedDeviceIdDeviceCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates =
  os.getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates =
  os.postMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount =
  os.getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os.getMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os.deleteMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os.patchMeManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeManagedDevicesManagedDeviceIdDeviceConfigurationStates =
  os.getMeManagedDevicesManagedDeviceIdDeviceConfigurationStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdDeviceConfigurationStates =
  os.postMeManagedDevicesManagedDeviceIdDeviceConfigurationStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount =
  os.getMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os.getMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os.deleteMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os.patchMeManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphRetire =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphRetire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphShutDown =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphShutDown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeManagedDevicesManagedDeviceIdMicrosoftGraphWipe =
  os.postMeManagedDevicesManagedDeviceIdMicrosoftGraphWipe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagedDevicesManagedDeviceIdUsers =
  os.getMeManagedDevicesManagedDeviceIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManager = os.getMeManager.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeManagerRef = os.getMeManagerRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeManagerRef = os.putMeManagerRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeManagerRef = os.deleteMeManagerRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOf = os.getMeMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfCount = os.getMeMemberOfCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphApplication =
  os.getMeMemberOfMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphApplicationCount =
  os.getMeMemberOfMicrosoftGraphApplicationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphDevice = os.getMeMemberOfMicrosoftGraphDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMemberOfMicrosoftGraphDeviceCount =
  os.getMeMemberOfMicrosoftGraphDeviceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphGroup = os.getMeMemberOfMicrosoftGraphGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMemberOfMicrosoftGraphGroupCount =
  os.getMeMemberOfMicrosoftGraphGroupCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphOrgContact =
  os.getMeMemberOfMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphOrgContactCount =
  os.getMeMemberOfMicrosoftGraphOrgContactCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphServicePrincipal =
  os.getMeMemberOfMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphServicePrincipalCount =
  os.getMeMemberOfMicrosoftGraphServicePrincipalCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfMicrosoftGraphUser = os.getMeMemberOfMicrosoftGraphUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMemberOfMicrosoftGraphUserCount = os.getMeMemberOfMicrosoftGraphUserCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMemberOfDirectoryObjectId = os.getMeMemberOfDirectoryObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphGroup =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMemberOfDirectoryObjectIdMicrosoftGraphUser =
  os.getMeMemberOfDirectoryObjectIdMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessages = os.getMeMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessages = os.postMeMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesCount = os.getMeMessagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMicrosoftGraphDelta = os.getMeMessagesMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMessagesMessageId = os.getMeMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMessagesMessageId = os.deleteMeMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeMessagesMessageId = os.patchMeMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdValue = os.getMeMessagesMessageIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMeMessagesMessageIdValue = os.putMeMessagesMessageIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMessagesMessageIdAttachments = os.getMeMessagesMessageIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMessagesMessageIdAttachments = os.postMeMessagesMessageIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMessagesMessageIdAttachmentsCount =
  os.getMeMessagesMessageIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeMessagesMessageIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMessagesMessageIdAttachmentsAttachmentId =
  os.getMeMessagesMessageIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMessagesMessageIdAttachmentsAttachmentId =
  os.deleteMeMessagesMessageIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdExtensions = os.getMeMessagesMessageIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMessagesMessageIdExtensions = os.postMeMessagesMessageIdExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMessagesMessageIdExtensionsCount =
  os.getMeMessagesMessageIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdExtensionsExtensionId =
  os.getMeMessagesMessageIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeMessagesMessageIdExtensionsExtensionId =
  os.deleteMeMessagesMessageIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeMessagesMessageIdExtensionsExtensionId =
  os.patchMeMessagesMessageIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphCopy =
  os.postMeMessagesMessageIdMicrosoftGraphCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphCreateForward =
  os.postMeMessagesMessageIdMicrosoftGraphCreateForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphCreateReply =
  os.postMeMessagesMessageIdMicrosoftGraphCreateReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphCreateReplyAll =
  os.postMeMessagesMessageIdMicrosoftGraphCreateReplyAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphForward =
  os.postMeMessagesMessageIdMicrosoftGraphForward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphMove =
  os.postMeMessagesMessageIdMicrosoftGraphMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphReply =
  os.postMeMessagesMessageIdMicrosoftGraphReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphReplyAll =
  os.postMeMessagesMessageIdMicrosoftGraphReplyAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMicrosoftGraphSend =
  os.postMeMessagesMessageIdMicrosoftGraphSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdMultiValueExtendedProperties =
  os.getMeMessagesMessageIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdMultiValueExtendedProperties =
  os.postMeMessagesMessageIdMultiValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdMultiValueExtendedPropertiesCount =
  os.getMeMessagesMessageIdMultiValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.getMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.deleteMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId =
  os.patchMeMessagesMessageIdMultiValueExtendedPropertiesMultiValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeMessagesMessageIdSingleValueExtendedProperties =
  os.getMeMessagesMessageIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMessagesMessageIdSingleValueExtendedProperties =
  os.postMeMessagesMessageIdSingleValueExtendedProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdSingleValueExtendedPropertiesCount =
  os.getMeMessagesMessageIdSingleValueExtendedPropertiesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.getMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.deleteMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId =
  os.patchMeMessagesMessageIdSingleValueExtendedPropertiesSingleValueLegacyExtendedPropertyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMicrosoftGraphAssignLicense = os.postMeMicrosoftGraphAssignLicense.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphChangePassword = os.postMeMicrosoftGraphChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphCheckMemberGroups =
  os.postMeMicrosoftGraphCheckMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphCheckMemberObjects =
  os.postMeMicrosoftGraphCheckMemberObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMicrosoftGraphExportDeviceAndAppManagementData =
  os.getMeMicrosoftGraphExportDeviceAndAppManagementData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMicrosoftGraphExportDeviceAndAppManagementDataSkipSkipTopTop =
  os.getMeMicrosoftGraphExportDeviceAndAppManagementDataSkipSkipTopTop.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMicrosoftGraphExportPersonalData =
  os.postMeMicrosoftGraphExportPersonalData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphFindMeetingTimes = os.postMeMicrosoftGraphFindMeetingTimes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphGetMailTips = os.postMeMicrosoftGraphGetMailTips.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMicrosoftGraphGetManagedAppDiagnosticStatuses =
  os.getMeMicrosoftGraphGetManagedAppDiagnosticStatuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMicrosoftGraphGetManagedAppPolicies =
  os.getMeMicrosoftGraphGetManagedAppPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMicrosoftGraphGetManagedDevicesWithAppFailures =
  os.getMeMicrosoftGraphGetManagedDevicesWithAppFailures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphGetMemberGroups = os.postMeMicrosoftGraphGetMemberGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphGetMemberObjects = os.postMeMicrosoftGraphGetMemberObjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeMicrosoftGraphReminderViewStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os.getMeMicrosoftGraphReminderViewStartDateTimeStartDateTimeEndDateTimeEndDateTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeMicrosoftGraphRemoveAllDevicesFromManagement =
  os.postMeMicrosoftGraphRemoveAllDevicesFromManagement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphReprocessLicenseAssignment =
  os.postMeMicrosoftGraphReprocessLicenseAssignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphRestore = os.postMeMicrosoftGraphRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphRevokeSignInSessions =
  os.postMeMicrosoftGraphRevokeSignInSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphSendMail = os.postMeMicrosoftGraphSendMail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeMicrosoftGraphTranslateExchangeIds =
  os.postMeMicrosoftGraphTranslateExchangeIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeMicrosoftGraphWipeManagedAppRegistrationsByDeviceTag =
  os.postMeMicrosoftGraphWipeManagedAppRegistrationsByDeviceTag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOauth2PermissionGrants = os.getMeOauth2PermissionGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOauth2PermissionGrantsCount = os.getMeOauth2PermissionGrantsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOauth2PermissionGrantsOAuth2PermissionGrantId =
  os.getMeOauth2PermissionGrantsOAuth2PermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenote = os.getMeOnenote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenote = os.deleteMeOnenote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenote = os.patchMeOnenote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooks = os.getMeOnenoteNotebooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteNotebooks = os.postMeOnenoteNotebooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksCount = os.getMeOnenoteNotebooksCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeOnenoteNotebooksMicrosoftGraphGetNotebookFromWebUrl =
  os.postMeOnenoteNotebooksMicrosoftGraphGetNotebookFromWebUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksMicrosoftGraphGetRecentNotebooksIncludePersonalNotebooksIncludePersonalNotebooks =
  os.getMeOnenoteNotebooksMicrosoftGraphGetRecentNotebooksIncludePersonalNotebooksIncludePersonalNotebooks.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookId = os.getMeOnenoteNotebooksNotebookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeOnenoteNotebooksNotebookId = os.deleteMeOnenoteNotebooksNotebookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeOnenoteNotebooksNotebookId = os.patchMeOnenoteNotebooksNotebookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeOnenoteNotebooksNotebookIdMicrosoftGraphCopyNotebook =
  os.postMeOnenoteNotebooksNotebookIdMicrosoftGraphCopyNotebook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionGroups =
  os.getMeOnenoteNotebooksNotebookIdSectionGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteNotebooksNotebookIdSectionGroups =
  os.postMeOnenoteNotebooksNotebookIdSectionGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionGroupsCount =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId =
  os.deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId =
  os.patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentNotebook =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentSectionGroup =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdParentSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroups =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroups.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsCount =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1 =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSections.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsCount =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.deleteMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.patchMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.putMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent =
  os.postMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup =
  os.getMeOnenoteNotebooksNotebookIdSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSections =
  os.getMeOnenoteNotebooksNotebookIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteNotebooksNotebookIdSections =
  os.postMeOnenoteNotebooksNotebookIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionsCount =
  os.getMeOnenoteNotebooksNotebookIdSectionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId =
  os.deleteMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId =
  os.patchMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook =
  os.postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup =
  os.postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages =
  os.postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesCount =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.deleteMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.patchMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.putMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection =
  os.postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent =
  os.postMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentNotebook =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentSectionGroup =
  os.getMeOnenoteNotebooksNotebookIdSectionsOnenoteSectionIdParentSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteOperations = os.getMeOnenoteOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteOperations = os.postMeOnenoteOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteOperationsCount = os.getMeOnenoteOperationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenoteOperationsOnenoteOperationId =
  os.getMeOnenoteOperationsOnenoteOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteOperationsOnenoteOperationId =
  os.deleteMeOnenoteOperationsOnenoteOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteOperationsOnenoteOperationId =
  os.patchMeOnenoteOperationsOnenoteOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenotePages = os.getMeOnenotePages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenotePages = os.postMeOnenotePages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenotePagesCount = os.getMeOnenotePagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenotePagesOnenotePageId = os.getMeOnenotePagesOnenotePageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeOnenotePagesOnenotePageId = os.deleteMeOnenotePagesOnenotePageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeOnenotePagesOnenotePageId = os.patchMeOnenotePagesOnenotePageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenotePagesOnenotePageIdContent =
  os.getMeOnenotePagesOnenotePageIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeOnenotePagesOnenotePageIdContent =
  os.putMeOnenotePagesOnenotePageIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenotePagesOnenotePageIdMicrosoftGraphCopyToSection =
  os.postMeOnenotePagesOnenotePageIdMicrosoftGraphCopyToSection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenotePagesOnenotePageIdMicrosoftGraphOnenotePatchContent =
  os.postMeOnenotePagesOnenotePageIdMicrosoftGraphOnenotePatchContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenotePagesOnenotePageIdMicrosoftGraphPreview =
  os.getMeOnenotePagesOnenotePageIdMicrosoftGraphPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenotePagesOnenotePageIdParentNotebook =
  os.getMeOnenotePagesOnenotePageIdParentNotebook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenotePagesOnenotePageIdParentSection =
  os.getMeOnenotePagesOnenotePageIdParentSection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteResources = os.getMeOnenoteResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteResources = os.postMeOnenoteResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteResourcesCount = os.getMeOnenoteResourcesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenoteResourcesOnenoteResourceId =
  os.getMeOnenoteResourcesOnenoteResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteResourcesOnenoteResourceId =
  os.deleteMeOnenoteResourcesOnenoteResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteResourcesOnenoteResourceId =
  os.patchMeOnenoteResourcesOnenoteResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteResourcesOnenoteResourceIdContent =
  os.getMeOnenoteResourcesOnenoteResourceIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeOnenoteResourcesOnenoteResourceIdContent =
  os.putMeOnenoteResourcesOnenoteResourceIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroups = os.getMeOnenoteSectionGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeOnenoteSectionGroups = os.postMeOnenoteSectionGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenoteSectionGroupsCount = os.getMeOnenoteSectionGroupsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenoteSectionGroupsSectionGroupId =
  os.getMeOnenoteSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteSectionGroupsSectionGroupId =
  os.deleteMeOnenoteSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteSectionGroupsSectionGroupId =
  os.patchMeOnenoteSectionGroupsSectionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdParentNotebook =
  os.getMeOnenoteSectionGroupsSectionGroupIdParentNotebook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdParentSectionGroup =
  os.getMeOnenoteSectionGroupsSectionGroupIdParentSectionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdSectionGroups =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdSectionGroupsCount =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1 =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionGroupsSectionGroupId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSections =
  os.getMeOnenoteSectionGroupsSectionGroupIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteSectionGroupsSectionGroupIdSections =
  os.postMeOnenoteSectionGroupsSectionGroupIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsCount =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.deleteMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId =
  os.patchMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook =
  os.postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup =
  os.postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages =
  os.postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.deleteMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId =
  os.patchMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.putMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection =
  os.postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent =
  os.postMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdPagesOnenotePageIdParentSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup =
  os.getMeOnenoteSectionGroupsSectionGroupIdSectionsOnenoteSectionIdParentSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSections = os.getMeOnenoteSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteSections = os.postMeOnenoteSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionsCount = os.getMeOnenoteSectionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnenoteSectionsOnenoteSectionId = os.getMeOnenoteSectionsOnenoteSectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeOnenoteSectionsOnenoteSectionId =
  os.deleteMeOnenoteSectionsOnenoteSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteSectionsOnenoteSectionId =
  os.patchMeOnenoteSectionsOnenoteSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook =
  os.postMeOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup =
  os.postMeOnenoteSectionsOnenoteSectionIdMicrosoftGraphCopyToSectionGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionsOnenoteSectionIdPages =
  os.getMeOnenoteSectionsOnenoteSectionIdPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteSectionsOnenoteSectionIdPages =
  os.postMeOnenoteSectionsOnenoteSectionIdPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionsOnenoteSectionIdPagesCount =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId =
  os.deleteMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId =
  os.patchMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent =
  os.putMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection =
  os.postMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphCopyToSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent =
  os.postMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphOnenotePatchContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdMicrosoftGraphPreview.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentNotebook.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentSection =
  os.getMeOnenoteSectionsOnenoteSectionIdPagesOnenotePageIdParentSection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnenoteSectionsOnenoteSectionIdParentNotebook =
  os.getMeOnenoteSectionsOnenoteSectionIdParentNotebook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnenoteSectionsOnenoteSectionIdParentSectionGroup =
  os.getMeOnenoteSectionsOnenoteSectionIdParentSectionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnlineMeetings = os.getMeOnlineMeetings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnlineMeetings = os.postMeOnlineMeetings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnlineMeetingsCount = os.getMeOnlineMeetingsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnlineMeetingsMicrosoftGraphCreateOrGet =
  os.postMeOnlineMeetingsMicrosoftGraphCreateOrGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnlineMeetingsOnlineMeetingId = os.getMeOnlineMeetingsOnlineMeetingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeOnlineMeetingsOnlineMeetingId =
  os.deleteMeOnlineMeetingsOnlineMeetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOnlineMeetingsOnlineMeetingId = os.patchMeOnlineMeetingsOnlineMeetingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReports =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeOnlineMeetingsOnlineMeetingIdAttendanceReports =
  os.postMeOnlineMeetingsOnlineMeetingIdAttendanceReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsCount =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os.deleteMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os.patchMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords =
  os.postMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os.deleteMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os.patchMeOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOnlineMeetingsOnlineMeetingIdAttendeeReport =
  os.getMeOnlineMeetingsOnlineMeetingIdAttendeeReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeOnlineMeetingsOnlineMeetingIdAttendeeReport =
  os.putMeOnlineMeetingsOnlineMeetingIdAttendeeReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOutlook = os.getMeOutlook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOutlookMasterCategories = os.getMeOutlookMasterCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeOutlookMasterCategories = os.postMeOutlookMasterCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOutlookMasterCategoriesCount = os.getMeOutlookMasterCategoriesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOutlookMasterCategoriesOutlookCategoryId =
  os.getMeOutlookMasterCategoriesOutlookCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeOutlookMasterCategoriesOutlookCategoryId =
  os.deleteMeOutlookMasterCategoriesOutlookCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeOutlookMasterCategoriesOutlookCategoryId =
  os.patchMeOutlookMasterCategoriesOutlookCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOutlookMicrosoftGraphSupportedLanguages =
  os.getMeOutlookMicrosoftGraphSupportedLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOutlookMicrosoftGraphSupportedTimeZones =
  os.getMeOutlookMicrosoftGraphSupportedTimeZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOutlookMicrosoftGraphSupportedTimeZonesTimeZoneStandardTimeZoneStandard =
  os.getMeOutlookMicrosoftGraphSupportedTimeZonesTimeZoneStandardTimeZoneStandard.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOwnedDevices = os.getMeOwnedDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesCount = os.getMeOwnedDevicesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphAppRoleAssignment =
  os.getMeOwnedDevicesMicrosoftGraphAppRoleAssignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphAppRoleAssignmentCount =
  os.getMeOwnedDevicesMicrosoftGraphAppRoleAssignmentCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphDevice =
  os.getMeOwnedDevicesMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphDeviceCount =
  os.getMeOwnedDevicesMicrosoftGraphDeviceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphEndpoint =
  os.getMeOwnedDevicesMicrosoftGraphEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesMicrosoftGraphEndpointCount =
  os.getMeOwnedDevicesMicrosoftGraphEndpointCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesDirectoryObjectId = os.getMeOwnedDevicesDirectoryObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphAppRoleAssignment =
  os.getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphAppRoleAssignment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphDevice =
  os.getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphEndpoint =
  os.getMeOwnedDevicesDirectoryObjectIdMicrosoftGraphEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjects = os.getMeOwnedObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsCount = os.getMeOwnedObjectsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsMicrosoftGraphApplication =
  os.getMeOwnedObjectsMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsMicrosoftGraphApplicationCount =
  os.getMeOwnedObjectsMicrosoftGraphApplicationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsMicrosoftGraphGroup = os.getMeOwnedObjectsMicrosoftGraphGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOwnedObjectsMicrosoftGraphGroupCount =
  os.getMeOwnedObjectsMicrosoftGraphGroupCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsMicrosoftGraphServicePrincipal =
  os.getMeOwnedObjectsMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsMicrosoftGraphServicePrincipalCount =
  os.getMeOwnedObjectsMicrosoftGraphServicePrincipalCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsDirectoryObjectId = os.getMeOwnedObjectsDirectoryObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication =
  os.getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup =
  os.getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getMeOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePeople = os.getMePeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePeopleCount = os.getMePeopleCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePeoplePersonId = os.getMePeoplePersonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePhoto = os.getMePhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePhoto = os.patchMePhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePhotoValue = os.getMePhotoValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePhotoValue = os.putMePhotoValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePhotos = os.getMePhotos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePhotosCount = os.getMePhotosCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePhotosProfilePhotoId = os.getMePhotosProfilePhotoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePhotosProfilePhotoIdValue = os.getMePhotosProfilePhotoIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMePhotosProfilePhotoIdValue = os.putMePhotosProfilePhotoIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePlanner = os.getMePlanner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlanner = os.deleteMePlanner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlanner = os.patchMePlanner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlans = os.getMePlannerPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePlannerPlans = os.postMePlannerPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansCount = os.getMePlannerPlansCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanId = os.getMePlannerPlansPlannerPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMePlannerPlansPlannerPlanId = os.deleteMePlannerPlansPlannerPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMePlannerPlansPlannerPlanId = os.patchMePlannerPlansPlannerPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePlannerPlansPlannerPlanIdBuckets =
  os.getMePlannerPlansPlannerPlanIdBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePlannerPlansPlannerPlanIdBuckets =
  os.postMePlannerPlansPlannerPlanIdBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdBucketsCount =
  os.getMePlannerPlansPlannerPlanIdBucketsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketId =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketId =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketId =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks =
  os.postMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdDetails =
  os.getMePlannerPlansPlannerPlanIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerPlansPlannerPlanIdDetails =
  os.deleteMePlannerPlansPlannerPlanIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerPlansPlannerPlanIdDetails =
  os.patchMePlannerPlansPlannerPlanIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdTasks = os.getMePlannerPlansPlannerPlanIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMePlannerPlansPlannerPlanIdTasks = os.postMePlannerPlansPlannerPlanIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePlannerPlansPlannerPlanIdTasksCount =
  os.getMePlannerPlansPlannerPlanIdTasksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdTasksPlannerTaskId =
  os.getMePlannerPlansPlannerPlanIdTasksPlannerTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskId =
  os.deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerPlansPlannerPlanIdTasksPlannerTaskId =
  os.patchMePlannerPlansPlannerPlanIdTasksPlannerTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails =
  os.getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails =
  os.deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails =
  os.patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.getMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.deleteMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os.patchMePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMePlannerTasks = os.getMePlannerTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePlannerTasks = os.postMePlannerTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerTasksCount = os.getMePlannerTasksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerTasksPlannerTaskId = os.getMePlannerTasksPlannerTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMePlannerTasksPlannerTaskId = os.deleteMePlannerTasksPlannerTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMePlannerTasksPlannerTaskId = os.patchMePlannerTasksPlannerTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.getMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.deleteMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os.patchMePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerTasksPlannerTaskIdBucketTaskBoardFormat =
  os.getMePlannerTasksPlannerTaskIdBucketTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerTasksPlannerTaskIdBucketTaskBoardFormat =
  os.deleteMePlannerTasksPlannerTaskIdBucketTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerTasksPlannerTaskIdBucketTaskBoardFormat =
  os.patchMePlannerTasksPlannerTaskIdBucketTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerTasksPlannerTaskIdDetails =
  os.getMePlannerTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerTasksPlannerTaskIdDetails =
  os.deleteMePlannerTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerTasksPlannerTaskIdDetails =
  os.patchMePlannerTasksPlannerTaskIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlannerTasksPlannerTaskIdProgressTaskBoardFormat =
  os.getMePlannerTasksPlannerTaskIdProgressTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePlannerTasksPlannerTaskIdProgressTaskBoardFormat =
  os.deleteMePlannerTasksPlannerTaskIdProgressTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePlannerTasksPlannerTaskIdProgressTaskBoardFormat =
  os.patchMePlannerTasksPlannerTaskIdProgressTaskBoardFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePresence = os.getMePresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMePresence = os.deleteMePresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMePresence = os.patchMePresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePresenceMicrosoftGraphClearPresence =
  os.postMePresenceMicrosoftGraphClearPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePresenceMicrosoftGraphClearUserPreferredPresence =
  os.postMePresenceMicrosoftGraphClearUserPreferredPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePresenceMicrosoftGraphSetPresence =
  os.postMePresenceMicrosoftGraphSetPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMePresenceMicrosoftGraphSetUserPreferredPresence =
  os.postMePresenceMicrosoftGraphSetUserPreferredPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevices = os.getMeRegisteredDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesCount = os.getMeRegisteredDevicesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeRegisteredDevicesMicrosoftGraphAppRoleAssignment =
  os.getMeRegisteredDevicesMicrosoftGraphAppRoleAssignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesMicrosoftGraphAppRoleAssignmentCount =
  os.getMeRegisteredDevicesMicrosoftGraphAppRoleAssignmentCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesMicrosoftGraphDevice =
  os.getMeRegisteredDevicesMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesMicrosoftGraphDeviceCount =
  os.getMeRegisteredDevicesMicrosoftGraphDeviceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesMicrosoftGraphEndpoint =
  os.getMeRegisteredDevicesMicrosoftGraphEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesMicrosoftGraphEndpointCount =
  os.getMeRegisteredDevicesMicrosoftGraphEndpointCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesDirectoryObjectId =
  os.getMeRegisteredDevicesDirectoryObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphAppRoleAssignment =
  os.getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphAppRoleAssignment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphDevice =
  os.getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphEndpoint =
  os.getMeRegisteredDevicesDirectoryObjectIdMicrosoftGraphEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeScopedRoleMemberOf = os.getMeScopedRoleMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeScopedRoleMemberOf = os.postMeScopedRoleMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeScopedRoleMemberOfCount = os.getMeScopedRoleMemberOfCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeScopedRoleMemberOfScopedRoleMembershipId =
  os.getMeScopedRoleMemberOfScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeScopedRoleMemberOfScopedRoleMembershipId =
  os.deleteMeScopedRoleMemberOfScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeScopedRoleMemberOfScopedRoleMembershipId =
  os.patchMeScopedRoleMemberOfScopedRoleMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeSettings = os.getMeSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeSettings = os.deleteMeSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeSettings = os.patchMeSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeSettingsShiftPreferences = os.getMeSettingsShiftPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeSettingsShiftPreferences = os.deleteMeSettingsShiftPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeSettingsShiftPreferences = os.patchMeSettingsShiftPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTeamwork = os.getMeTeamwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTeamwork = os.deleteMeTeamwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTeamwork = os.patchMeTeamwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTeamworkAssociatedTeams = os.getMeTeamworkAssociatedTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeTeamworkAssociatedTeams = os.postMeTeamworkAssociatedTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTeamworkAssociatedTeamsCount = os.getMeTeamworkAssociatedTeamsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTeamworkAssociatedTeamsAssociatedTeamInfoId =
  os.getMeTeamworkAssociatedTeamsAssociatedTeamInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTeamworkAssociatedTeamsAssociatedTeamInfoId =
  os.deleteMeTeamworkAssociatedTeamsAssociatedTeamInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTeamworkAssociatedTeamsAssociatedTeamInfoId =
  os.patchMeTeamworkAssociatedTeamsAssociatedTeamInfoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTeamworkInstalledApps = os.getMeTeamworkInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeTeamworkInstalledApps = os.postMeTeamworkInstalledApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTeamworkInstalledAppsCount = os.getMeTeamworkInstalledAppsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId =
  os.getMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId =
  os.deleteMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId =
  os.patchMeTeamworkInstalledAppsUserScopeTeamsAppInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTeamworkInstalledAppsUserScopeTeamsAppInstallationIdChat =
  os.getMeTeamworkInstalledAppsUserScopeTeamsAppInstallationIdChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTeamworkMicrosoftGraphSendActivityNotification =
  os.postMeTeamworkMicrosoftGraphSendActivityNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodo = os.getMeTodo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTodo = os.deleteMeTodo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTodo = os.patchMeTodo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoLists = os.getMeTodoLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoLists = os.postMeTodoLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsCount = os.getMeTodoListsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsMicrosoftGraphDelta = os.getMeTodoListsMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTodoListsTodoTaskListId = os.getMeTodoListsTodoTaskListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeTodoListsTodoTaskListId = os.deleteMeTodoListsTodoTaskListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMeTodoListsTodoTaskListId = os.patchMeTodoListsTodoTaskListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTodoListsTodoTaskListIdExtensions =
  os.getMeTodoListsTodoTaskListIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdExtensions =
  os.postMeTodoListsTodoTaskListIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdExtensionsCount =
  os.getMeTodoListsTodoTaskListIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdExtensionsExtensionId =
  os.getMeTodoListsTodoTaskListIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTodoListsTodoTaskListIdExtensionsExtensionId =
  os.deleteMeTodoListsTodoTaskListIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTodoListsTodoTaskListIdExtensionsExtensionId =
  os.patchMeTodoListsTodoTaskListIdExtensionsExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasks = os.getMeTodoListsTodoTaskListIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeTodoListsTodoTaskListIdTasks = os.postMeTodoListsTodoTaskListIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTodoListsTodoTaskListIdTasksCount =
  os.getMeTodoListsTodoTaskListIdTasksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksMicrosoftGraphDelta =
  os.getMeTodoListsTodoTaskListIdTasksMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMeTodoListsTodoTaskListIdTasksTodoTaskId =
  os.patchMeTodoListsTodoTaskListIdTasksTodoTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessions =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsCount =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId =
  os.patchMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionIdContent =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionIdContent =
  os.putMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentSessionsAttachmentSessionIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachments =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachments =
  os.postMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsCount =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsMicrosoftGraphCreateUploadSession =
  os.postMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsMicrosoftGraphCreateUploadSession.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseIdValue =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseIdValue =
  os.putMeTodoListsTodoTaskListIdTasksTodoTaskIdAttachmentsAttachmentBaseIdValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItems =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItems =
  os.postMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsCount =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId =
  os.patchMeTodoListsTodoTaskListIdTasksTodoTaskIdChecklistItemsChecklistItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensions =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensions =
  os.postMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsCount =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId =
  os.patchMeTodoListsTodoTaskListIdTasksTodoTaskIdExtensionsExtensionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResources =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResources =
  os.postMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesCount =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId =
  os.getMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId =
  os.deleteMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId =
  os.patchMeTodoListsTodoTaskListIdTasksTodoTaskIdLinkedResourcesLinkedResourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTransitiveMemberOf = os.getMeTransitiveMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfCount = os.getMeTransitiveMemberOfCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTransitiveMemberOfMicrosoftGraphApplication =
  os.getMeTransitiveMemberOfMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphApplicationCount =
  os.getMeTransitiveMemberOfMicrosoftGraphApplicationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphDevice =
  os.getMeTransitiveMemberOfMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphDeviceCount =
  os.getMeTransitiveMemberOfMicrosoftGraphDeviceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphGroup =
  os.getMeTransitiveMemberOfMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphGroupCount =
  os.getMeTransitiveMemberOfMicrosoftGraphGroupCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphOrgContact =
  os.getMeTransitiveMemberOfMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphOrgContactCount =
  os.getMeTransitiveMemberOfMicrosoftGraphOrgContactCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphServicePrincipal =
  os.getMeTransitiveMemberOfMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphServicePrincipalCount =
  os.getMeTransitiveMemberOfMicrosoftGraphServicePrincipalCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphUser =
  os.getMeTransitiveMemberOfMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfMicrosoftGraphUserCount =
  os.getMeTransitiveMemberOfMicrosoftGraphUserCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfDirectoryObjectId =
  os.getMeTransitiveMemberOfDirectoryObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser =
  os.getMeTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
