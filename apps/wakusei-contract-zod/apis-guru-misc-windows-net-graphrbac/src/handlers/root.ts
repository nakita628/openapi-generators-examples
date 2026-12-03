import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTenantIDApplications = os.getTenantIDApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDApplications = os.postTenantIDApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDApplicationsApplicationObjectId =
  os.getTenantIDApplicationsApplicationObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenantIDApplicationsApplicationObjectId =
  os.deleteTenantIDApplicationsApplicationObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDApplicationsApplicationObjectId =
  os.patchTenantIDApplicationsApplicationObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDApplicationsApplicationObjectIdLinksOwners =
  os.postTenantIDApplicationsApplicationObjectIdLinksOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId =
  os.deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getTenantIDApplicationsApplicationObjectIdKeyCredentials =
  os.getTenantIDApplicationsApplicationObjectIdKeyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDApplicationsApplicationObjectIdKeyCredentials =
  os.patchTenantIDApplicationsApplicationObjectIdKeyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDApplicationsApplicationObjectIdOwners =
  os.getTenantIDApplicationsApplicationObjectIdOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDApplicationsApplicationObjectIdPasswordCredentials =
  os.getTenantIDApplicationsApplicationObjectIdPasswordCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDApplicationsApplicationObjectIdPasswordCredentials =
  os.patchTenantIDApplicationsApplicationObjectIdPasswordCredentials.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getTenantIDDeletedApplications = os.getTenantIDDeletedApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTenantIDDeletedApplicationsApplicationObjectId =
  os.deleteTenantIDDeletedApplicationsApplicationObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDDeletedApplicationsObjectIdRestore =
  os.postTenantIDDeletedApplicationsObjectIdRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDDomains = os.getTenantIDDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDDomainsDomainName = os.getTenantIDDomainsDomainName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTenantIDGetObjectsByObjectIds = os.postTenantIDGetObjectsByObjectIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantIDGroups = os.getTenantIDGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDGroups = os.postTenantIDGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDGroupsGroupObjectIdLinksMembers =
  os.postTenantIDGroupsGroupObjectIdLinksMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId =
  os.deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDGroupsObjectId = os.getTenantIDGroupsObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTenantIDGroupsObjectId = os.deleteTenantIDGroupsObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTenantIDGroupsObjectIdLinksOwners =
  os.postTenantIDGroupsObjectIdLinksOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId =
  os.deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDGroupsObjectIdGetMemberGroups =
  os.postTenantIDGroupsObjectIdGetMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDGroupsObjectIdMembers = os.getTenantIDGroupsObjectIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantIDGroupsObjectIdOwners = os.getTenantIDGroupsObjectIdOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTenantIDIsMemberOf = os.postTenantIDIsMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDMe = os.getTenantIDMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDMeOwnedObjects = os.getTenantIDMeOwnedObjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantIDOauth2PermissionGrants = os.getTenantIDOauth2PermissionGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTenantIDOauth2PermissionGrants = os.postTenantIDOauth2PermissionGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTenantIDOauth2PermissionGrantsObjectId =
  os.deleteTenantIDOauth2PermissionGrantsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipals = os.getTenantIDServicePrincipals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTenantIDServicePrincipals = os.postTenantIDServicePrincipals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenantIDServicePrincipalsObjectId = os.getTenantIDServicePrincipalsObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTenantIDServicePrincipalsObjectId =
  os.deleteTenantIDServicePrincipalsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDServicePrincipalsObjectId =
  os.patchTenantIDServicePrincipalsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDServicePrincipalsObjectIdLinksOwners =
  os.postTenantIDServicePrincipalsObjectIdLinksOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId =
  os.deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo =
  os.getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipalsObjectIdAppRoleAssignments =
  os.getTenantIDServicePrincipalsObjectIdAppRoleAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipalsObjectIdKeyCredentials =
  os.getTenantIDServicePrincipalsObjectIdKeyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDServicePrincipalsObjectIdKeyCredentials =
  os.patchTenantIDServicePrincipalsObjectIdKeyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipalsObjectIdOwners =
  os.getTenantIDServicePrincipalsObjectIdOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipalsObjectIdPasswordCredentials =
  os.getTenantIDServicePrincipalsObjectIdPasswordCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenantIDServicePrincipalsObjectIdPasswordCredentials =
  os.patchTenantIDServicePrincipalsObjectIdPasswordCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDServicePrincipalsByAppIdApplicationIDObjectId =
  os.getTenantIDServicePrincipalsByAppIdApplicationIDObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDUsers = os.getTenantIDUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDUsers = os.postTenantIDUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantIDUsersObjectIdGetMemberGroups =
  os.postTenantIDUsersObjectIdGetMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenantIDUsersUpnOrObjectId = os.getTenantIDUsersUpnOrObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTenantIDUsersUpnOrObjectId = os.deleteTenantIDUsersUpnOrObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTenantIDUsersUpnOrObjectId = os.patchTenantIDUsersUpnOrObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
