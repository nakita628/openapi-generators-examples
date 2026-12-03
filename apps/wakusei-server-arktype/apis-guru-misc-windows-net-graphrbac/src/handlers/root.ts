import { os } from '@orpc/server'
import { type } from 'arktype'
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
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserSchema,
} from '../components'

export const getTenantIDApplications = os
  .route({
    method: 'GET',
    path: '/{tenantID}/applications',
    tags: ['Application'],
    description: 'Lists applications by filter parameters.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(ApplicationListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDApplications = os
  .route({
    method: 'POST',
    path: '/{tenantID}/applications',
    tags: ['Application'],
    description: 'Create a new application.',
    successStatus: 201,
    successDescription: 'The application was created successfully.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      displayName: type('string').describe('The display name of the application.'),
      'identifierUris?': type('string[]').describe('A collection of URIs for the application.'),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDApplicationsApplicationObjectId = os
  .route({
    method: 'GET',
    path: '/{tenantID}/applications/{applicationObjectId}',
    tags: ['Application'],
    description: 'Get an application by object ID.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDApplicationsApplicationObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/applications/{applicationObjectId}',
    tags: ['Application'],
    description: 'Delete an application.',
    successStatus: 204,
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDApplicationsApplicationObjectId = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/applications/{applicationObjectId}',
    tags: ['Application'],
    description: 'Update an existing application.',
    successStatus: 204,
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      'displayName?': type('string').describe('The display name of the application.'),
      'identifierUris?': type('string[]').describe('A collection of URIs for the application.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDApplicationsApplicationObjectIdLinksOwners = os
  .route({
    method: 'POST',
    path: '/{tenantID}/applications/{applicationObjectId}/$links/owners',
    tags: ['ApplicationOwners'],
    description: 'Add an owner to an application.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      url: type('string').describe(
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/applications/{applicationObjectId}/$links/owners/{ownerObjectId}',
    tags: ['ApplicationOwners'],
    description: 'Remove a member from owners.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      ownerObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDApplicationsApplicationObjectIdKeyCredentials = os
  .route({
    method: 'GET',
    path: '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    tags: ['ApplicationKeyCredentials'],
    description: 'Get the keyCredentials associated with an application.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(KeyCredentialListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDApplicationsApplicationObjectIdKeyCredentials = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    tags: ['ApplicationKeyCredentials'],
    description: 'Update the keyCredentials associated with an application.',
    successStatus: 204,
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      value: type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDApplicationsApplicationObjectIdOwners = os
  .route({
    method: 'GET',
    path: '/{tenantID}/applications/{applicationObjectId}/owners',
    tags: ['ApplicationOwners'],
    summary: 'Directory objects that are owners of the application.',
    description: 'The owners are a set of non-admin users who are allowed to modify this object.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDApplicationsApplicationObjectIdPasswordCredentials = os
  .route({
    method: 'GET',
    path: '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    tags: ['ApplicationPasswordCredentials'],
    description: 'Get the passwordCredentials associated with an application.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(PasswordCredentialListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDApplicationsApplicationObjectIdPasswordCredentials = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    tags: ['ApplicationPasswordCredentials'],
    description: 'Update passwordCredentials associated with an application.',
    successStatus: 204,
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      value: type(PasswordCredentialSchema)
        .array()
        .describe('A collection of PasswordCredentials.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDDeletedApplications = os
  .route({
    method: 'GET',
    path: '/{tenantID}/deletedApplications',
    tags: ['deletedApplications'],
    description: 'Gets a list of deleted applications in the directory.',
    successDescription: 'The applications were retrieved successfully.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(ApplicationListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDDeletedApplicationsApplicationObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/deletedApplications/{applicationObjectId}',
    tags: ['Application'],
    description: 'Hard-delete an application.',
    successStatus: 204,
  })
  .input(
    type({
      applicationObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDDeletedApplicationsObjectIdRestore = os
  .route({
    method: 'POST',
    path: '/{tenantID}/deletedApplications/{objectId}/restore',
    tags: ['deletedApplications'],
    description: 'Restores the deleted application in the directory.',
    successDescription: 'The application was restored successfully.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDDomains = os
  .route({
    method: 'GET',
    path: '/{tenantID}/domains',
    tags: ['Domain'],
    description: 'Gets a list of domains for the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(DomainListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDDomainsDomainName = os
  .route({
    method: 'GET',
    path: '/{tenantID}/domains/{domainName}',
    tags: ['Domain'],
    description: 'Gets a specific domain in the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ domainName: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDGetObjectsByObjectIds = os
  .route({
    method: 'POST',
    path: '/{tenantID}/getObjectsByObjectIds',
    tags: ['Objects'],
    description:
      'Gets the directory objects specified in a list of object IDs. You can also specify which resource collections (users, groups, etc.) should be searched by specifying the optional types parameter.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      'includeDirectoryObjectReferences?': type('boolean').describe(
        'If true, also searches for object IDs in the partner tenant.',
      ),
      'objectIds?': type('string[]').describe('The requested object IDs.'),
      'types?': type('string[]').describe('The requested object types.'),
    }),
  )
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDGroups = os
  .route({
    method: 'GET',
    path: '/{tenantID}/groups',
    tags: ['Group'],
    description: 'Gets list of groups for the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(GroupListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDGroups = os
  .route({
    method: 'POST',
    path: '/{tenantID}/groups',
    tags: ['Group'],
    description: 'Create a group in the directory.',
    successStatus: 201,
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      displayName: type('string').describe('Group display name'),
      mailEnabled: type('false').describe(
        'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
      ),
      mailNickname: type('string').describe('Mail nickname'),
      securityEnabled: type('true').describe(
        'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
      ),
    }),
  )
  .output(ADGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDGroupsGroupObjectIdLinksMembers = os
  .route({
    method: 'POST',
    path: '/{tenantID}/groups/{groupObjectId}/$links/members',
    tags: ['Group'],
    description: 'Add a member to a group.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      groupObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      url: type('string').describe(
        'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/groups/{groupObjectId}/$links/members/{memberObjectId}',
    tags: ['Group'],
    description: 'Remove a member from a group.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      groupObjectId: type('string'),
      memberObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDGroupsObjectId = os
  .route({
    method: 'GET',
    path: '/{tenantID}/groups/{objectId}',
    tags: ['Group'],
    description: 'Gets group information from the directory.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(ADGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDGroupsObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/groups/{objectId}',
    tags: ['Group'],
    description: 'Delete a group from the directory.',
    successStatus: 204,
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDGroupsObjectIdLinksOwners = os
  .route({
    method: 'POST',
    path: '/{tenantID}/groups/{objectId}/$links/owners',
    tags: ['GroupsOwners'],
    description: 'Add an owner to a group.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      url: type('string').describe(
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/groups/{objectId}/$links/owners/{ownerObjectId}',
    tags: ['GroupsOwners'],
    description: 'Remove a member from owners.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      objectId: type('string'),
      ownerObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDGroupsObjectIdGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/{tenantID}/groups/{objectId}/getMemberGroups',
    tags: ['Group'],
    description:
      'Gets a collection of object IDs of groups of which the specified group is a member.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      securityEnabledOnly: type('boolean').describe(
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
      ),
    }),
  )
  .output(GroupGetMemberGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDGroupsObjectIdMembers = os
  .route({
    method: 'GET',
    path: '/{tenantID}/groups/{objectId}/members',
    tags: ['Group'],
    description: 'Gets the members of a group.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDGroupsObjectIdOwners = os
  .route({
    method: 'GET',
    path: '/{tenantID}/groups/{objectId}/owners',
    tags: ['GroupOwners'],
    summary: 'Directory objects that are owners of the group.',
    description: 'The owners are a set of non-admin users who are allowed to modify this object.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDIsMemberOf = os
  .route({
    method: 'POST',
    path: '/{tenantID}/isMemberOf',
    tags: ['Group'],
    description:
      'Checks whether the specified user, group, contact, or service principal is a direct or transitive member of the specified group.',
    successDescription:
      'OK. Indicates success. Returns true if the user, contact, group, or service principal is a direct or a transitive member of the specified group; otherwise, false.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      groupId: type('string').describe('The object ID of the group to check.'),
      memberId: type('string').describe(
        'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
      ),
    }),
  )
  .output(CheckGroupMembershipResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDMe = os
  .route({
    method: 'GET',
    path: '/{tenantID}/me',
    tags: ['SignedInUser'],
    description: 'Gets the details for the currently logged-in user.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(type({ tenantID: type('string'), 'api-version': type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDMeOwnedObjects = os
  .route({
    method: 'GET',
    path: '/{tenantID}/me/ownedObjects',
    tags: ['SignedInUser'],
    description: 'Get the list of directory objects that are owned by the user.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(type({ tenantID: type('string'), 'api-version': type('string') }))
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDOauth2PermissionGrants = os
  .route({
    method: 'GET',
    path: '/{tenantID}/oauth2PermissionGrants',
    tags: ['OAuth2PermissionGrant_List'],
    description: 'Queries OAuth2 permissions grants for the relevant SP ObjectId of an app.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(OAuth2PermissionGrantListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDOauth2PermissionGrants = os
  .route({
    method: 'POST',
    path: '/{tenantID}/oauth2PermissionGrants',
    tags: ['OAuth2PermissionGrant_Create'],
    description: 'Grants OAuth2 permissions for the relevant resource Ids of an app.',
    successStatus: 201,
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      'clientId?': type('string').describe(
        "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
      ),
      'consentType?': type("'AllPrincipals' | 'Principal'").describe(
        'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
      ),
      'expiryTime?': type('string').describe('Expiry time for TTL'),
      'objectId?': type('string').describe('The id of the permission grant'),
      'odata.type?': type('string').describe('Microsoft.DirectoryServices.OAuth2PermissionGrant'),
      'principalId?': type('string').describe(
        'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
      ),
      'resourceId?': type('string').describe('Object Id of the resource you want to grant'),
      'scope?': type('string').describe(
        'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
      ),
      'startTime?': type('string').describe('Start time for TTL'),
    }),
  )
  .output(OAuth2PermissionGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDOauth2PermissionGrantsObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/oauth2PermissionGrants/{objectId}',
    tags: ['OAuth2PermissionGrant_delete'],
    description: 'Delete a OAuth2 permission grant for the relevant resource Ids of an app.',
    successStatus: 204,
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipals = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals',
    tags: ['ServicePrincipal'],
    description: 'Gets a list of service principals from the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ tenantID: type('string'), '$filter?': type('string'), 'api-version': type('string') }),
  )
  .output(ServicePrincipalListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDServicePrincipals = os
  .route({
    method: 'POST',
    path: '/{tenantID}/servicePrincipals',
    tags: ['ServicePrincipal'],
    description: 'Creates a service principal in the directory.',
    successStatus: 201,
    successDescription: 'The service principal was created successfully.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      appId: type('string').describe('The application ID.'),
    }),
  )
  .output(ServicePrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectId = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}',
    tags: ['ServicePrincipal'],
    description:
      'Gets service principal information from the directory. Query by objectId or pass a filter to query by appId',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(ServicePrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDServicePrincipalsObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/servicePrincipals/{objectId}',
    tags: ['ServicePrincipal'],
    description: 'Deletes a service principal from the directory.',
    successStatus: 204,
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDServicePrincipalsObjectId = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/servicePrincipals/{objectId}',
    tags: ['ServicePrincipal'],
    description: 'Updates a service principal in the directory.',
    successStatus: 204,
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDServicePrincipalsObjectIdLinksOwners = os
  .route({
    method: 'POST',
    path: '/{tenantID}/servicePrincipals/{objectId}/$links/owners',
    tags: ['ServicePrincipalOwners'],
    description: 'Add an owner to a service principal.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      url: type('string').describe(
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/servicePrincipals/{objectId}/$links/owners/{ownerObjectId}',
    tags: ['ServicePrincipalOwners'],
    description: 'Remove a member from owners.',
    successStatus: 204,
    successDescription: 'No Content. Indicates success. No response body is returned.',
  })
  .input(
    type({
      objectId: type('string'),
      ownerObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignedTo',
    tags: ['ServicePrincipalAppRoleAssignedTo'],
    summary:
      'Principals (users, groups, and service principals) that are assigned to this service principal.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(AppRoleAssignmentListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignments = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignments',
    tags: ['ServicePrincipalAppRoleAssignments'],
    summary: 'Applications that the service principal is assigned to.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(AppRoleAssignmentListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectIdKeyCredentials = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
    tags: ['ServicePrincipalKeyCredentials'],
    description: 'Get the keyCredentials associated with the specified service principal.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(KeyCredentialListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDServicePrincipalsObjectIdKeyCredentials = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
    tags: ['ServicePrincipalKeyCredentials'],
    description: 'Update the keyCredentials associated with a service principal.',
    successStatus: 204,
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      value: type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectIdOwners = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}/owners',
    tags: ['ServicePrincipalOwners'],
    summary: 'Directory objects that are owners of this service principal.',
    description: 'The owners are a set of non-admin users who are allowed to modify this object.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(DirectoryObjectListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsObjectIdPasswordCredentials = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    tags: ['ServicePrincipalPasswordCredentials'],
    description: 'Gets the passwordCredentials associated with a service principal.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({ objectId: type('string'), tenantID: type('string'), 'api-version': type('string') }),
  )
  .output(PasswordCredentialListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDServicePrincipalsObjectIdPasswordCredentials = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    tags: ['ServicePrincipalPasswordCredentials'],
    description: 'Updates the passwordCredentials associated with a service principal.',
    successStatus: 204,
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      value: type(PasswordCredentialSchema)
        .array()
        .describe('A collection of PasswordCredentials.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDServicePrincipalsByAppIdApplicationIDObjectId = os
  .route({
    method: 'GET',
    path: '/{tenantID}/servicePrincipalsByAppId/{applicationID}/objectId',
    tags: ['ServicePrincipalsByAppId'],
    description: 'Gets an object id for a given application id from the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      tenantID: type('string'),
      applicationID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(ServicePrincipalObjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDUsers = os
  .route({
    method: 'GET',
    path: '/{tenantID}/users',
    tags: ['User'],
    description: 'Gets list of users for the current tenant.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      tenantID: type('string'),
      '$filter?': type('string'),
      '$expand?': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'api-version': type('string'),
    }),
  )
  .output(UserListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDUsers = os
  .route({
    method: 'POST',
    path: '/{tenantID}/users',
    tags: ['User'],
    description: 'Create a new user.',
    successStatus: 201,
    successDescription:
      'Created. Indicates success. The new user is returned in the response body.',
  })
  .input(
    type({
      tenantID: type('string'),
      'api-version': type('string'),
      accountEnabled: type('boolean').describe('Whether the account is enabled.'),
      displayName: type('string').describe('The display name of the user.'),
      'mail?': type('string').describe('The primary email address of the user.'),
      mailNickname: type('string').describe('The mail alias for the user.'),
      passwordProfile: PasswordProfileSchema,
      userPrincipalName: type('string').describe(
        'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantIDUsersObjectIdGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/{tenantID}/users/{objectId}/getMemberGroups',
    tags: ['User'],
    description:
      'Gets a collection that contains the object IDs of the groups of which the user is a member.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      objectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      securityEnabledOnly: type('boolean').describe(
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
      ),
    }),
  )
  .output(UserGetMemberGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantIDUsersUpnOrObjectId = os
  .route({
    method: 'GET',
    path: '/{tenantID}/users/{upnOrObjectId}',
    tags: ['User'],
    description: 'Gets user information from the directory.',
    successDescription: 'OK. The operation was successful.',
  })
  .input(
    type({
      upnOrObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantIDUsersUpnOrObjectId = os
  .route({
    method: 'DELETE',
    path: '/{tenantID}/users/{upnOrObjectId}',
    tags: ['User'],
    description: 'Delete a user.',
    successStatus: 204,
  })
  .input(
    type({
      upnOrObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantIDUsersUpnOrObjectId = os
  .route({
    method: 'PATCH',
    path: '/{tenantID}/users/{upnOrObjectId}',
    tags: ['User'],
    description: 'Updates a user.',
    successStatus: 204,
    successDescription: 'No Content.',
  })
  .input(
    type({
      upnOrObjectId: type('string'),
      tenantID: type('string'),
      'api-version': type('string'),
      'accountEnabled?': type('boolean').describe('Whether the account is enabled.'),
      'displayName?': type('string').describe('The display name of the user.'),
      'mail?': type('string').describe('The primary email address of the user.'),
      'mailNickname?': type('string').describe('The mail alias for the user.'),
      'passwordProfile?': PasswordProfileSchema,
      'userPrincipalName?': type('string').describe(
        'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
