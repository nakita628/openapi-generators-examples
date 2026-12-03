import { oc } from '@orpc/contract'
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
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserSchema,
} from './components'

export const contract = {
  getTenantIDApplications: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/applications',
      tags: ['Application'],
      description: 'Lists applications by filter parameters.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(ApplicationListResultSchema),
  postTenantIDApplications: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/applications',
      tags: ['Application'],
      description: 'Create a new application.',
      successStatus: 201,
      successDescription: 'The application was created successfully.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
        displayName: v.pipe(v.string(), v.description('The display name of the application.')),
        identifierUris: v.optional(
          v.pipe(v.array(v.string()), v.description('A collection of URIs for the application.')),
        ),
      }),
    )
    .output(ApplicationSchema),
  getTenantIDApplicationsApplicationObjectId: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/applications/{applicationObjectId}',
      tags: ['Application'],
      description: 'Get an application by object ID.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    )
    .output(ApplicationSchema),
  deleteTenantIDApplicationsApplicationObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/applications/{applicationObjectId}',
      tags: ['Application'],
      description: 'Delete an application.',
      successStatus: 204,
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  patchTenantIDApplicationsApplicationObjectId: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/applications/{applicationObjectId}',
      tags: ['Application'],
      description: 'Update an existing application.',
      successStatus: 204,
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The display name of the application.')),
        ),
        identifierUris: v.optional(
          v.pipe(v.array(v.string()), v.description('A collection of URIs for the application.')),
        ),
      }),
    ),
  postTenantIDApplicationsApplicationObjectIdLinksOwners: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/applications/{applicationObjectId}/$links/owners',
      tags: ['ApplicationOwners'],
      description: 'Add an owner to an application.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    ),
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/applications/{applicationObjectId}/$links/owners/{ownerObjectId}',
      tags: ['ApplicationOwners'],
      description: 'Remove a member from owners.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        ownerObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  getTenantIDApplicationsApplicationObjectIdKeyCredentials: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
      tags: ['ApplicationKeyCredentials'],
      description: 'Get the keyCredentials associated with an application.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    )
    .output(KeyCredentialListResultSchema),
  patchTenantIDApplicationsApplicationObjectIdKeyCredentials: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
      tags: ['ApplicationKeyCredentials'],
      description: 'Update the keyCredentials associated with an application.',
      successStatus: 204,
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        value: v.pipe(
          v.array(KeyCredentialSchema),
          v.description('A collection of KeyCredentials.'),
        ),
      }),
    ),
  getTenantIDApplicationsApplicationObjectIdOwners: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/applications/{applicationObjectId}/owners',
      tags: ['ApplicationOwners'],
      summary: 'Directory objects that are owners of the application.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    )
    .output(DirectoryObjectListResultSchema),
  getTenantIDApplicationsApplicationObjectIdPasswordCredentials: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
      tags: ['ApplicationPasswordCredentials'],
      description: 'Get the passwordCredentials associated with an application.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    )
    .output(PasswordCredentialListResultSchema),
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentials: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
      tags: ['ApplicationPasswordCredentials'],
      description: 'Update passwordCredentials associated with an application.',
      successStatus: 204,
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        value: v.pipe(
          v.array(PasswordCredentialSchema),
          v.description('A collection of PasswordCredentials.'),
        ),
      }),
    ),
  getTenantIDDeletedApplications: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/deletedApplications',
      tags: ['deletedApplications'],
      description: 'Gets a list of deleted applications in the directory.',
      successDescription: 'The applications were retrieved successfully.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(ApplicationListResultSchema),
  deleteTenantIDDeletedApplicationsApplicationObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/deletedApplications/{applicationObjectId}',
      tags: ['Application'],
      description: 'Hard-delete an application.',
      successStatus: 204,
    })
    .input(
      v.object({
        applicationObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  postTenantIDDeletedApplicationsObjectIdRestore: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/deletedApplications/{objectId}/restore',
      tags: ['deletedApplications'],
      description: 'Restores the deleted application in the directory.',
      successDescription: 'The application was restored successfully.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(ApplicationSchema),
  getTenantIDDomains: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/domains',
      tags: ['Domain'],
      description: 'Gets a list of domains for the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(DomainListResultSchema),
  getTenantIDDomainsDomainName: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/domains/{domainName}',
      tags: ['Domain'],
      description: 'Gets a specific domain in the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ domainName: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(DomainSchema),
  postTenantIDGetObjectsByObjectIds: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/getObjectsByObjectIds',
      tags: ['Objects'],
      description:
        'Gets the directory objects specified in a list of object IDs. You can also specify which resource collections (users, groups, etc.) should be searched by specifying the optional types parameter.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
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
    .output(DirectoryObjectListResultSchema),
  getTenantIDGroups: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/groups',
      tags: ['Group'],
      description: 'Gets list of groups for the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(GroupListResultSchema),
  postTenantIDGroups: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/groups',
      tags: ['Group'],
      description: 'Create a group in the directory.',
      successStatus: 201,
    })
    .input(
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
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
    .output(ADGroupSchema),
  postTenantIDGroupsGroupObjectIdLinksMembers: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/groups/{groupObjectId}/$links/members',
      tags: ['Group'],
      description: 'Add a member to a group.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        groupObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    ),
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/groups/{groupObjectId}/$links/members/{memberObjectId}',
      tags: ['Group'],
      description: 'Remove a member from a group.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        groupObjectId: v.string(),
        memberObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  getTenantIDGroupsObjectId: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/groups/{objectId}',
      tags: ['Group'],
      description: 'Gets group information from the directory.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(ADGroupSchema),
  deleteTenantIDGroupsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/groups/{objectId}',
      tags: ['Group'],
      description: 'Delete a group from the directory.',
      successStatus: 204,
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() })),
  postTenantIDGroupsObjectIdLinksOwners: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/groups/{objectId}/$links/owners',
      tags: ['GroupsOwners'],
      description: 'Add an owner to a group.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    ),
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/groups/{objectId}/$links/owners/{ownerObjectId}',
      tags: ['GroupsOwners'],
      description: 'Remove a member from owners.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        objectId: v.string(),
        ownerObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  postTenantIDGroupsObjectIdGetMemberGroups: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/groups/{objectId}/getMemberGroups',
      tags: ['Group'],
      description:
        'Gets a collection of object IDs of groups of which the specified group is a member.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        securityEnabledOnly: v.pipe(
          v.boolean(),
          v.description(
            'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          ),
        ),
      }),
    )
    .output(GroupGetMemberGroupsResultSchema),
  getTenantIDGroupsObjectIdMembers: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/groups/{objectId}/members',
      tags: ['Group'],
      description: 'Gets the members of a group.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(DirectoryObjectListResultSchema),
  getTenantIDGroupsObjectIdOwners: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/groups/{objectId}/owners',
      tags: ['GroupOwners'],
      summary: 'Directory objects that are owners of the group.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(DirectoryObjectListResultSchema),
  postTenantIDIsMemberOf: oc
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
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
        groupId: v.pipe(v.string(), v.description('The object ID of the group to check.')),
        memberId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
          ),
        ),
      }),
    )
    .output(CheckGroupMembershipResultSchema),
  getTenantIDMe: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/me',
      tags: ['SignedInUser'],
      description: 'Gets the details for the currently logged-in user.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ tenantID: v.string(), 'api-version': v.string() }))
    .output(UserSchema),
  getTenantIDMeOwnedObjects: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/me/ownedObjects',
      tags: ['SignedInUser'],
      description: 'Get the list of directory objects that are owned by the user.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ tenantID: v.string(), 'api-version': v.string() }))
    .output(DirectoryObjectListResultSchema),
  getTenantIDOauth2PermissionGrants: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/oauth2PermissionGrants',
      tags: ['OAuth2PermissionGrant_List'],
      description: 'Queries OAuth2 permissions grants for the relevant SP ObjectId of an app.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(OAuth2PermissionGrantListResultSchema),
  postTenantIDOauth2PermissionGrants: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/oauth2PermissionGrants',
      tags: ['OAuth2PermissionGrant_Create'],
      description: 'Grants OAuth2 permissions for the relevant resource Ids of an app.',
      successStatus: 201,
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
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
    .output(OAuth2PermissionGrantSchema),
  deleteTenantIDOauth2PermissionGrantsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/oauth2PermissionGrants/{objectId}',
      tags: ['OAuth2PermissionGrant_delete'],
      description: 'Delete a OAuth2 permission grant for the relevant resource Ids of an app.',
      successStatus: 204,
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() })),
  getTenantIDServicePrincipals: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals',
      tags: ['ServicePrincipal'],
      description: 'Gets a list of service principals from the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        'api-version': v.string(),
      }),
    )
    .output(ServicePrincipalListResultSchema),
  postTenantIDServicePrincipals: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/servicePrincipals',
      tags: ['ServicePrincipal'],
      description: 'Creates a service principal in the directory.',
      successStatus: 201,
      successDescription: 'The service principal was created successfully.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
        appId: v.pipe(v.string(), v.description('The application ID.')),
      }),
    )
    .output(ServicePrincipalSchema),
  getTenantIDServicePrincipalsObjectId: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}',
      tags: ['ServicePrincipal'],
      description:
        'Gets service principal information from the directory. Query by objectId or pass a filter to query by appId',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(ServicePrincipalSchema),
  deleteTenantIDServicePrincipalsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/servicePrincipals/{objectId}',
      tags: ['ServicePrincipal'],
      description: 'Deletes a service principal from the directory.',
      successStatus: 204,
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() })),
  patchTenantIDServicePrincipalsObjectId: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/servicePrincipals/{objectId}',
      tags: ['ServicePrincipal'],
      description: 'Updates a service principal in the directory.',
      successStatus: 204,
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() })),
  postTenantIDServicePrincipalsObjectIdLinksOwners: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/servicePrincipals/{objectId}/$links/owners',
      tags: ['ServicePrincipalOwners'],
      description: 'Add an owner to a service principal.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          ),
        ),
      }),
    ),
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/servicePrincipals/{objectId}/$links/owners/{ownerObjectId}',
      tags: ['ServicePrincipalOwners'],
      description: 'Remove a member from owners.',
      successStatus: 204,
      successDescription: 'No Content. Indicates success. No response body is returned.',
    })
    .input(
      v.object({
        objectId: v.string(),
        ownerObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
      }),
    ),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignedTo',
      tags: ['ServicePrincipalAppRoleAssignedTo'],
      summary:
        'Principals (users, groups, and service principals) that are assigned to this service principal.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(AppRoleAssignmentListResultSchema),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignments: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignments',
      tags: ['ServicePrincipalAppRoleAssignments'],
      summary: 'Applications that the service principal is assigned to.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(AppRoleAssignmentListResultSchema),
  getTenantIDServicePrincipalsObjectIdKeyCredentials: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
      tags: ['ServicePrincipalKeyCredentials'],
      description: 'Get the keyCredentials associated with the specified service principal.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(KeyCredentialListResultSchema),
  patchTenantIDServicePrincipalsObjectIdKeyCredentials: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
      tags: ['ServicePrincipalKeyCredentials'],
      description: 'Update the keyCredentials associated with a service principal.',
      successStatus: 204,
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        value: v.pipe(
          v.array(KeyCredentialSchema),
          v.description('A collection of KeyCredentials.'),
        ),
      }),
    ),
  getTenantIDServicePrincipalsObjectIdOwners: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}/owners',
      tags: ['ServicePrincipalOwners'],
      summary: 'Directory objects that are owners of this service principal.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(DirectoryObjectListResultSchema),
  getTenantIDServicePrincipalsObjectIdPasswordCredentials: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
      tags: ['ServicePrincipalPasswordCredentials'],
      description: 'Gets the passwordCredentials associated with a service principal.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ objectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(PasswordCredentialListResultSchema),
  patchTenantIDServicePrincipalsObjectIdPasswordCredentials: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
      tags: ['ServicePrincipalPasswordCredentials'],
      description: 'Updates the passwordCredentials associated with a service principal.',
      successStatus: 204,
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        value: v.pipe(
          v.array(PasswordCredentialSchema),
          v.description('A collection of PasswordCredentials.'),
        ),
      }),
    ),
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectId: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/servicePrincipalsByAppId/{applicationID}/objectId',
      tags: ['ServicePrincipalsByAppId'],
      description: 'Gets an object id for a given application id from the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ tenantID: v.string(), applicationID: v.string(), 'api-version': v.string() }))
    .output(ServicePrincipalObjectResultSchema),
  getTenantIDUsers: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/users',
      tags: ['User'],
      description: 'Gets list of users for the current tenant.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        tenantID: v.string(),
        $filter: v.optional(v.string()),
        $expand: v.optional(v.string()),
        $top: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(999),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        'api-version': v.string(),
      }),
    )
    .output(UserListResultSchema),
  postTenantIDUsers: oc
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
      v.object({
        tenantID: v.string(),
        'api-version': v.string(),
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
    .output(UserSchema),
  postTenantIDUsersObjectIdGetMemberGroups: oc
    .route({
      method: 'POST',
      path: '/{tenantID}/users/{objectId}/getMemberGroups',
      tags: ['User'],
      description:
        'Gets a collection that contains the object IDs of the groups of which the user is a member.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(
      v.object({
        objectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
        securityEnabledOnly: v.pipe(
          v.boolean(),
          v.description(
            'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          ),
        ),
      }),
    )
    .output(UserGetMemberGroupsResultSchema),
  getTenantIDUsersUpnOrObjectId: oc
    .route({
      method: 'GET',
      path: '/{tenantID}/users/{upnOrObjectId}',
      tags: ['User'],
      description: 'Gets user information from the directory.',
      successDescription: 'OK. The operation was successful.',
    })
    .input(v.object({ upnOrObjectId: v.string(), tenantID: v.string(), 'api-version': v.string() }))
    .output(UserSchema),
  deleteTenantIDUsersUpnOrObjectId: oc
    .route({
      method: 'DELETE',
      path: '/{tenantID}/users/{upnOrObjectId}',
      tags: ['User'],
      description: 'Delete a user.',
      successStatus: 204,
    })
    .input(
      v.object({ upnOrObjectId: v.string(), tenantID: v.string(), 'api-version': v.string() }),
    ),
  patchTenantIDUsersUpnOrObjectId: oc
    .route({
      method: 'PATCH',
      path: '/{tenantID}/users/{upnOrObjectId}',
      tags: ['User'],
      description: 'Updates a user.',
      successStatus: 204,
      successDescription: 'No Content.',
    })
    .input(
      v.object({
        upnOrObjectId: v.string(),
        tenantID: v.string(),
        'api-version': v.string(),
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
    ),
}
