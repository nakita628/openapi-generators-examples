import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphInvitationSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    tags: ['invitations.invitation'],
    summary: 'Get entities from invitations',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'id desc',
              'invitedUserDisplayName',
              'invitedUserDisplayName desc',
              'invitedUserEmailAddress',
              'invitedUserEmailAddress desc',
              'invitedUserMessageInfo',
              'invitedUserMessageInfo desc',
              'invitedUserType',
              'invitedUserType desc',
              'inviteRedeemUrl',
              'inviteRedeemUrl desc',
              'inviteRedirectUrl',
              'inviteRedirectUrl desc',
              'resetRedemption',
              'resetRedemption desc',
              'sendInvitationMessage',
              'sendInvitationMessage desc',
              'status',
              'status desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'invitedUserDisplayName' | 'invitedUserEmailAddress' | 'invitedUserMessageInfo' | 'invitedUserType' | 'inviteRedeemUrl' | 'inviteRedirectUrl' | 'resetRedemption' | 'sendInvitationMessage' | 'status' | 'invitedUser'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'invitedUser'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitations = os
  .route({
    method: 'POST',
    path: '/invitations',
    tags: ['invitations.invitation'],
    summary: 'Create invitation',
    description:
      'Use this API to create a new invitation. Invitation adds an external user to the organization. When creating a new invitation you have several options available:',
    successStatus: 201,
  })
  .input(MicrosoftGraphInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsCount = os
  .route({ method: 'GET', path: '/invitations/$count', summary: 'Get the number of the resource' })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Get entity from invitations by key',
  })
  .input(
    type({
      'invitation-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'invitedUserDisplayName' | 'invitedUserEmailAddress' | 'invitedUserMessageInfo' | 'invitedUserType' | 'inviteRedeemUrl' | 'inviteRedirectUrl' | 'resetRedemption' | 'sendInvitationMessage' | 'status' | 'invitedUser'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'invitedUser'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitationsInvitationId = os
  .route({
    method: 'DELETE',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Delete entity from invitations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'invitation-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInvitationsInvitationId = os
  .route({
    method: 'PATCH',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Update entity in invitations',
  })
  .input(type({ 'invitation-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsInvitationIdInvitedUser = os
  .route({
    method: 'GET',
    path: '/invitations/{invitation-id}/invitedUser',
    tags: ['invitations.user'],
    summary: 'Get invitedUser from invitations',
    description: 'The user created as part of the invitation creation. Read-Only',
  })
  .input(
    type({
      'invitation-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'deletedDateTime',
              'accountEnabled',
              'ageGroup',
              'assignedLicenses',
              'assignedPlans',
              'authorizationInfo',
              'businessPhones',
              'city',
              'companyName',
              'consentProvidedForMinor',
              'country',
              'createdDateTime',
              'creationType',
              'department',
              'displayName',
              'employeeHireDate',
              'employeeId',
              'employeeLeaveDateTime',
              'employeeOrgData',
              'employeeType',
              'externalUserState',
              'externalUserStateChangeDateTime',
              'faxNumber',
              'givenName',
              'identities',
              'imAddresses',
              'isResourceAccount',
              'jobTitle',
              'lastPasswordChangeDateTime',
              'legalAgeGroupClassification',
              'licenseAssignmentStates',
              'mail',
              'mailNickname',
              'mobilePhone',
              'officeLocation',
              'onPremisesDistinguishedName',
              'onPremisesDomainName',
              'onPremisesExtensionAttributes',
              'onPremisesImmutableId',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'onPremisesUserPrincipalName',
              'otherMails',
              'passwordPolicies',
              'passwordProfile',
              'postalCode',
              'preferredDataLocation',
              'preferredLanguage',
              'provisionedPlans',
              'proxyAddresses',
              'securityIdentifier',
              'showInAddressList',
              'signInSessionsValidFromDateTime',
              'state',
              'streetAddress',
              'surname',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'mailboxSettings',
              'deviceEnrollmentLimit',
              'aboutMe',
              'birthday',
              'hireDate',
              'interests',
              'mySite',
              'pastProjects',
              'preferredName',
              'responsibilities',
              'schools',
              'skills',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              '*',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
