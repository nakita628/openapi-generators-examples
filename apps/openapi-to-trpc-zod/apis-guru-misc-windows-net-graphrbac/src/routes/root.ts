import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplications: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        displayName: z.string().meta({ description: 'The display name of the application.' }),
        identifierUris: z
          .array(z.string())
          .meta({ description: 'A collection of URIs for the application.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the application.' })
          .exactOptional(),
        identifierUris: z
          .array(z.string())
          .meta({ description: 'A collection of URIs for the application.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplicationsApplicationObjectIdLinksOwners: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        url: z
          .string()
          .meta({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        ownerObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        value: z
          .array(KeyCredentialSchema)
          .meta({ description: 'A collection of KeyCredentials.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdOwners: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        value: z
          .array(PasswordCredentialSchema)
          .meta({ description: 'A collection of PasswordCredentials.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDeletedApplications: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDDeletedApplicationsApplicationObjectId: t.procedure
    .input(
      z.object({
        applicationObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDDeletedApplicationsObjectIdRestore: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomains: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(DomainListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomainsDomainName: t.procedure
    .input(z.object({ domainName: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGetObjectsByObjectIds: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        includeDirectoryObjectReferences: z
          .boolean()
          .meta({ description: 'If true, also searches for object IDs in the partner tenant.' })
          .exactOptional(),
        objectIds: z
          .array(z.string())
          .meta({ description: 'The requested object IDs.' })
          .exactOptional(),
        types: z
          .array(z.string())
          .meta({ description: 'The requested object types.' })
          .exactOptional(),
      }),
    )
    .output(DirectoryObjectListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroups: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(GroupListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroups: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        displayName: z.string().meta({ description: 'Group display name' }),
        mailEnabled: z
          .literal(false)
          .meta({
            description:
              'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
          }),
        mailNickname: z.string().meta({ description: 'Mail nickname' }),
        securityEnabled: z
          .literal(true)
          .meta({
            description:
              'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
          }),
      }),
    )
    .output(ADGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsGroupObjectIdLinksMembers: t.procedure
    .input(
      z.object({
        groupObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        url: z
          .string()
          .meta({
            description:
              'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId: t.procedure
    .input(
      z.object({
        groupObjectId: z.string(),
        memberObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectId: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(ADGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectId: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdLinksOwners: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        url: z
          .string()
          .meta({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        ownerObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdGetMemberGroups: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        securityEnabledOnly: z
          .boolean()
          .meta({
            description:
              'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          }),
      }),
    )
    .output(GroupGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdMembers: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdOwners: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDIsMemberOf: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        groupId: z.string().meta({ description: 'The object ID of the group to check.' }),
        memberId: z
          .string()
          .meta({
            description:
              'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
          }),
      }),
    )
    .output(CheckGroupMembershipResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMe: t.procedure
    .input(z.object({ 'api-version': z.string(), tenantID: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMeOwnedObjects: t.procedure
    .input(z.object({ 'api-version': z.string(), tenantID: z.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDOauth2PermissionGrants: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(OAuth2PermissionGrantListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDOauth2PermissionGrants: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        clientId: z
          .string()
          .meta({
            description:
              "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
          })
          .exactOptional(),
        consentType: z
          .enum(['AllPrincipals', 'Principal'])
          .meta({
            description:
              'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
          })
          .exactOptional(),
        expiryTime: z.string().meta({ description: 'Expiry time for TTL' }).exactOptional(),
        objectId: z
          .string()
          .meta({ description: 'The id of the permission grant' })
          .exactOptional(),
        'odata.type': z
          .string()
          .meta({ description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant' })
          .exactOptional(),
        principalId: z
          .string()
          .meta({
            description:
              'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'Object Id of the resource you want to grant' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
          })
          .exactOptional(),
        startTime: z.string().meta({ description: 'Start time for TTL' }).exactOptional(),
      }),
    )
    .output(OAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDOauth2PermissionGrantsObjectId: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipals: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(ServicePrincipalListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipals: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        appId: z.string().meta({ description: 'The application ID.' }),
      }),
    )
    .output(ServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectId: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(ServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectId: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        body: ServicePrincipalUpdateParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipalsObjectIdLinksOwners: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        url: z
          .string()
          .meta({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        ownerObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignments: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        value: z
          .array(KeyCredentialSchema)
          .meta({ description: 'A collection of KeyCredentials.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdOwners: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(z.object({ objectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        value: z
          .array(PasswordCredentialSchema)
          .meta({ description: 'A collection of PasswordCredentials.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectId: t.procedure
    .input(z.object({ 'api-version': z.string(), tenantID: z.string(), applicationID: z.string() }))
    .output(ServicePrincipalObjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsers: t.procedure
    .input(
      z.object({
        $filter: z.string().exactOptional(),
        $expand: z.string().exactOptional(),
        $top: z.int().min(1).max(999).default(100).exactOptional(),
        'api-version': z.string(),
        tenantID: z.string(),
      }),
    )
    .output(UserListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsers: t.procedure
    .input(
      z.object({
        'api-version': z.string(),
        tenantID: z.string(),
        accountEnabled: z.boolean().meta({ description: 'Whether the account is enabled.' }),
        displayName: z.string().meta({ description: 'The display name of the user.' }),
        mail: z
          .string()
          .meta({ description: 'The primary email address of the user.' })
          .exactOptional(),
        mailNickname: z.string().meta({ description: 'The mail alias for the user.' }),
        passwordProfile: PasswordProfileSchema,
        userPrincipalName: z
          .string()
          .meta({
            description:
              'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsersObjectIdGetMemberGroups: t.procedure
    .input(
      z.object({
        objectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        securityEnabledOnly: z
          .boolean()
          .meta({
            description:
              'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          }),
      }),
    )
    .output(UserGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsersUpnOrObjectId: t.procedure
    .input(z.object({ upnOrObjectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDUsersUpnOrObjectId: t.procedure
    .input(z.object({ upnOrObjectId: z.string(), 'api-version': z.string(), tenantID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      z.object({
        upnOrObjectId: z.string(),
        'api-version': z.string(),
        tenantID: z.string(),
        accountEnabled: z
          .boolean()
          .meta({ description: 'Whether the account is enabled.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the user.' })
          .exactOptional(),
        mail: z
          .string()
          .meta({ description: 'The primary email address of the user.' })
          .exactOptional(),
        mailNickname: z
          .string()
          .meta({ description: 'The mail alias for the user.' })
          .exactOptional(),
        passwordProfile: PasswordProfileSchema.exactOptional(),
        userPrincipalName: z
          .string()
          .meta({
            description:
              'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
