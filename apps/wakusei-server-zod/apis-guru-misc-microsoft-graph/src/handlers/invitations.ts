import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphInvitationSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    tags: ['invitations.invitation'],
    summary: 'Get entities from invitations',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'invitedUser'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Get entity from invitations by key',
  })
  .input(
    z.object({
      'invitation-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'invitedUser'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'invitation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInvitationsInvitationId = os
  .route({
    method: 'PATCH',
    path: '/invitations/{invitation-id}',
    tags: ['invitations.invitation'],
    summary: 'Update entity in invitations',
  })
  .input(z.object({ 'invitation-id': z.string() }))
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
    z.object({
      'invitation-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
