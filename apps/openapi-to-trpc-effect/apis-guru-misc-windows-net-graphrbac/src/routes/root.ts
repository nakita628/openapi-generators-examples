import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          displayName: Schema.String.annotate({
            description: 'The display name of the application.',
          }),
          identifierUris: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A collection of URIs for the application.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display name of the application.' }),
          ),
          identifierUris: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A collection of URIs for the application.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplicationsApplicationObjectIdLinksOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          url: Schema.String.annotate({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          ownerObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyCredentialListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          value: Schema.Array(KeyCredentialSchema).annotate({
            description: 'A collection of KeyCredentials.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordCredentialListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          value: Schema.Array(PasswordCredentialSchema).annotate({
            description: 'A collection of PasswordCredentials.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDeletedApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDDeletedApplicationsApplicationObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDDeletedApplicationsObjectIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomainsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGetObjectsByObjectIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          includeDirectoryObjectReferences: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, also searches for object IDs in the partner tenant.',
            }),
          ),
          objectIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The requested object IDs.' }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The requested object types.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          displayName: Schema.String.annotate({ description: 'Group display name' }),
          mailEnabled: Schema.Literal(false).annotate({
            description:
              'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
          }),
          mailNickname: Schema.String.annotate({ description: 'Mail nickname' }),
          securityEnabled: Schema.Literal(true).annotate({
            description:
              'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ADGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsGroupObjectIdLinksMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          url: Schema.String.annotate({
            description:
              'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupObjectId: Schema.String,
          memberObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ADGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdLinksOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          url: Schema.String.annotate({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          ownerObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          securityEnabledOnly: Schema.Boolean.annotate({
            description:
              'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupGetMemberGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDIsMemberOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          groupId: Schema.String.annotate({ description: 'The object ID of the group to check.' }),
          memberId: Schema.String.annotate({
            description:
              'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckGroupMembershipResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-version': Schema.String, tenantID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMeOwnedObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-version': Schema.String, tenantID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDOauth2PermissionGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2PermissionGrantListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDOauth2PermissionGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
            }),
          ),
          consentType: Schema.optionalKey(
            Schema.Literals(['AllPrincipals', 'Principal']).annotate({
              description:
                'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
            }),
          ),
          expiryTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Expiry time for TTL' }),
          ),
          objectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the permission grant' }),
          ),
          'odata.type': Schema.optionalKey(
            Schema.String.annotate({
              description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant',
            }),
          ),
          principalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Object Id of the resource you want to grant' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Start time for TTL' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2PermissionGrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDOauth2PermissionGrantsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrincipalListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          appId: Schema.String.annotate({ description: 'The application ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrincipalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          body: ServicePrincipalUpdateParametersSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipalsObjectIdLinksOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          url: Schema.String.annotate({
            description:
              'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          ownerObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppRoleAssignmentListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppRoleAssignmentListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyCredentialListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          value: Schema.Array(KeyCredentialSchema).annotate({
            description: 'A collection of KeyCredentials.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryObjectListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordCredentialListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          value: Schema.Array(PasswordCredentialSchema).annotate({
            description: 'A collection of PasswordCredentials.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          applicationID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServicePrincipalObjectResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          $expand: Schema.optionalKey(Schema.String),
          $top: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(999),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String,
          tenantID: Schema.String,
          accountEnabled: Schema.Boolean.annotate({
            description: 'Whether the account is enabled.',
          }),
          displayName: Schema.String.annotate({ description: 'The display name of the user.' }),
          mail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The primary email address of the user.' }),
          ),
          mailNickname: Schema.String.annotate({ description: 'The mail alias for the user.' }),
          passwordProfile: PasswordProfileSchema,
          userPrincipalName: Schema.String.annotate({
            description:
              'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsersObjectIdGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          securityEnabledOnly: Schema.Boolean.annotate({
            description:
              'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGetMemberGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upnOrObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upnOrObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upnOrObjectId: Schema.String,
          'api-version': Schema.String,
          tenantID: Schema.String,
          accountEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the account is enabled.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display name of the user.' }),
          ),
          mail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The primary email address of the user.' }),
          ),
          mailNickname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The mail alias for the user.' }),
          ),
          passwordProfile: Schema.optionalKey(PasswordProfileSchema),
          userPrincipalName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
