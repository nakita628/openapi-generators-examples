import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ADGroupSchema,
  AppRoleAssignmentListResultSchema,
  ApplicationListResultSchema,
  ApplicationSchema,
  CheckGroupMembershipResultSchema,
  DirectoryObjectListResultSchema,
  DomainListResultSchema,
  DomainSchema,
  GroupGetMemberGroupsResultSchema,
  GroupListResultSchema,
  KeyCredentialListResultSchema,
  KeyCredentialSchema,
  OAuth2PermissionGrantListResultSchema,
  OAuth2PermissionGrantSchema,
  PasswordCredentialListResultSchema,
  PasswordCredentialSchema,
  PasswordProfileSchema,
  ServicePrincipalListResultSchema,
  ServicePrincipalObjectResultSchema,
  ServicePrincipalSchema,
  ServicePrincipalUpdateParametersSchema,
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getTenantIDApplications: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplications: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        displayName: v.pipe(v.string(), v.description('The display name of the application.')),
        identifierUris: v.optional(
          v.pipe(v.array(v.string()), v.description('A collection of URIs for the application.')),
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The display name of the application.')),
        ),
        identifierUris: v.optional(
          v.pipe(v.array(v.string()), v.description('A collection of URIs for the application.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplicationsApplicationObjectIdLinksOwners: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        ownerObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        value: v.pipe(
          v.array(KeyCredentialSchema),
          v.description('A collection of KeyCredentials.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdOwners: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        value: v.pipe(
          v.array(PasswordCredentialSchema),
          v.description('A collection of PasswordCredentials.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDeletedApplications: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDDeletedApplicationsApplicationObjectId: t.procedure
    .input(
      v.object({
        applicationObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDDeletedApplicationsObjectIdRestore: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomains: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(DomainListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomainsDomainName: t.procedure
    .input(v.object({ domainName: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGetObjectsByObjectIds: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        includeDirectoryObjectReferences: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, also searches for object IDs in the partner tenant.'),
          ),
        ),
        objectIds: v.optional(
          v.pipe(v.array(v.string()), v.description('The requested object IDs.')),
        ),
        types: v.optional(
          v.pipe(v.array(v.string()), v.description('The requested object types.')),
        ),
      }),
    )
    .output(DirectoryObjectListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroups: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(GroupListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroups: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        displayName: v.pipe(v.string(), v.description('Group display name')),
        mailEnabled: v.pipe(
          v.literal(false),
          v.description(
            'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
          ),
        ),
        mailNickname: v.pipe(v.string(), v.description('Mail nickname')),
        securityEnabled: v.pipe(
          v.literal(true),
          v.description(
            'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
          ),
        ),
      }),
    )
    .output(ADGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsGroupObjectIdLinksMembers: t.procedure
    .input(
      v.object({
        groupObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId: t.procedure
    .input(
      v.object({
        groupObjectId: v.string(),
        memberObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectId: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(ADGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectId: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdLinksOwners: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        ownerObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdGetMemberGroups: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        securityEnabledOnly: v.pipe(
          v.boolean(),
          v.description(
            'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          ),
        ),
      }),
    )
    .output(GroupGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdMembers: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdOwners: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDIsMemberOf: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        groupId: v.pipe(v.string(), v.description('The object ID of the group to check.')),
        memberId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
          ),
        ),
      }),
    )
    .output(CheckGroupMembershipResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMe: t.procedure
    .input(v.object({ 'api-version': v.string(), tenantID: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMeOwnedObjects: t.procedure
    .input(v.object({ 'api-version': v.string(), tenantID: v.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDOauth2PermissionGrants: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(OAuth2PermissionGrantListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDOauth2PermissionGrants: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
            ),
          ),
        ),
        consentType: v.optional(
          v.pipe(
            v.picklist(['AllPrincipals', 'Principal']),
            v.description(
              'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
            ),
          ),
        ),
        expiryTime: v.optional(v.pipe(v.string(), v.description('Expiry time for TTL'))),
        objectId: v.optional(v.pipe(v.string(), v.description('The id of the permission grant'))),
        'odata.type': v.optional(
          v.pipe(v.string(), v.description('Microsoft.DirectoryServices.OAuth2PermissionGrant')),
        ),
        principalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(v.string(), v.description('Object Id of the resource you want to grant')),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
            ),
          ),
        ),
        startTime: v.optional(v.pipe(v.string(), v.description('Start time for TTL'))),
      }),
    )
    .output(OAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDOauth2PermissionGrantsObjectId: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipals: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(ServicePrincipalListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipals: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        appId: v.pipe(v.string(), v.description('The application ID.')),
      }),
    )
    .output(ServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectId: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(ServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectId: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        body: ServicePrincipalUpdateParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipalsObjectIdLinksOwners: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        ownerObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignments: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        value: v.pipe(
          v.array(KeyCredentialSchema),
          v.description('A collection of KeyCredentials.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdOwners: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(v.object({ objectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        value: v.pipe(
          v.array(PasswordCredentialSchema),
          v.description('A collection of PasswordCredentials.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectId: t.procedure
    .input(v.object({ 'api-version': v.string(), tenantID: v.string(), applicationID: v.string() }))
    .output(ServicePrincipalObjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsers: t.procedure
    .input(
      v.object({
        $filter: v.optional(v.string()),
        $expand: v.optional(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)), 100),
        'api-version': v.string(),
        tenantID: v.string(),
      }),
    )
    .output(UserListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsers: t.procedure
    .input(
      v.object({
        'api-version': v.string(),
        tenantID: v.string(),
        accountEnabled: v.pipe(v.boolean(), v.description('Whether the account is enabled.')),
        displayName: v.pipe(v.string(), v.description('The display name of the user.')),
        mail: v.optional(
          v.pipe(v.string(), v.description('The primary email address of the user.')),
        ),
        mailNickname: v.pipe(v.string(), v.description('The mail alias for the user.')),
        passwordProfile: PasswordProfileSchema,
        userPrincipalName: v.pipe(
          v.string(),
          v.description(
            'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsersObjectIdGetMemberGroups: t.procedure
    .input(
      v.object({
        objectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        securityEnabledOnly: v.pipe(
          v.boolean(),
          v.description(
            'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          ),
        ),
      }),
    )
    .output(UserGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsersUpnOrObjectId: t.procedure
    .input(v.object({ upnOrObjectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDUsersUpnOrObjectId: t.procedure
    .input(v.object({ upnOrObjectId: v.string(), 'api-version': v.string(), tenantID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      v.object({
        upnOrObjectId: v.string(),
        'api-version': v.string(),
        tenantID: v.string(),
        accountEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether the account is enabled.')),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('The display name of the user.'))),
        mail: v.optional(
          v.pipe(v.string(), v.description('The primary email address of the user.')),
        ),
        mailNickname: v.optional(v.pipe(v.string(), v.description('The mail alias for the user.'))),
        passwordProfile: v.optional(PasswordProfileSchema),
        userPrincipalName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
