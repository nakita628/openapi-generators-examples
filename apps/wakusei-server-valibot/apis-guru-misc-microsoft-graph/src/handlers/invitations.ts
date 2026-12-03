import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphInvitationSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    tags: ['invitations.invitation'],
    summary: 'Get entities from invitations',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'invitedUserDisplayName',
              'invitedUserEmailAddress',
              'invitedUserMessageInfo',
              'invitedUserType',
              'inviteRedeemUrl',
              'inviteRedirectUrl',
              'resetRedemption',
              'sendInvitationMessage',
              'status',
              'invitedUser',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'invitedUser'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Get entity from invitations by key',
  })
  .input(
    v.object({
      'invitation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'invitedUserDisplayName',
              'invitedUserEmailAddress',
              'invitedUserMessageInfo',
              'invitedUserType',
              'inviteRedeemUrl',
              'inviteRedirectUrl',
              'resetRedemption',
              'sendInvitationMessage',
              'status',
              'invitedUser',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'invitedUser'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'invitation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInvitationsInvitationId = os
  .route({
    method: 'PATCH',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Update entity in invitations',
  })
  .input(v.object({ 'invitation-id': v.string() }))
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
    v.object({
      'invitation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
