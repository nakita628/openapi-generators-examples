import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphInvitationCollectionResponseSchema,
  MicrosoftGraphInvitationSchema,
  MicrosoftGraphUserSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'invitedUser'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphInvitationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(MicrosoftGraphInvitationSchema)
    .output(MicrosoftGraphInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsInvitationId: t.procedure
    .input(
      v.object({
        'invitation-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.picklist(['*', 'invitedUser'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(v.object({ 'invitation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInvitationsInvitationId: t.procedure
    .input(v.object({ 'invitation-id': v.string(), body: MicrosoftGraphInvitationSchema }))
    .output(MicrosoftGraphInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsInvitationIdInvitedUser: t.procedure
    .input(
      v.object({
        'invitation-id': v.string(),
        $select: v.optional(
          v.pipe(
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
