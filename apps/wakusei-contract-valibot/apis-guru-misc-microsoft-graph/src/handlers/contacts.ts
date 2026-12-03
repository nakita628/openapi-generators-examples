import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContacts = os.getContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContacts = os.postContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsCount = os.getContactsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsMicrosoftGraphDelta = os.getContactsMicrosoftGraphDelta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactsMicrosoftGraphGetAvailableExtensionProperties =
  os.postContactsMicrosoftGraphGetAvailableExtensionProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsMicrosoftGraphGetByIds = os.postContactsMicrosoftGraphGetByIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactsMicrosoftGraphValidateProperties =
  os.postContactsMicrosoftGraphValidateProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactId = os.getContactsOrgContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactsOrgContactId = os.deleteContactsOrgContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchContactsOrgContactId = os.patchContactsOrgContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsOrgContactIdDirectReports = os.getContactsOrgContactIdDirectReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsOrgContactIdDirectReportsCount =
  os.getContactsOrgContactIdDirectReportsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContactCount =
  os.getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContactCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdDirectReportsMicrosoftGraphUser =
  os.getContactsOrgContactIdDirectReportsMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdDirectReportsMicrosoftGraphUserCount =
  os.getContactsOrgContactIdDirectReportsMicrosoftGraphUserCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdDirectReportsDirectoryObjectId =
  os.getContactsOrgContactIdDirectReportsDirectoryObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphUser =
  os.getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdManager = os.getContactsOrgContactIdManager.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsOrgContactIdMemberOf = os.getContactsOrgContactIdMemberOf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsOrgContactIdMemberOfCount = os.getContactsOrgContactIdMemberOfCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsOrgContactIdMemberOfMicrosoftGraphApplication =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphApplicationCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphApplicationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphDevice =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphDeviceCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphDeviceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphGroup =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphGroupCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphGroupCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphOrgContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphOrgContactCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphOrgContactCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipal =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipalCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipalCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfMicrosoftGraphUser =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfMicrosoftGraphUserCount =
  os.getContactsOrgContactIdMemberOfMicrosoftGraphUserCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfDirectoryObjectId =
  os.getContactsOrgContactIdMemberOfDirectoryObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphApplication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphGroup =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphUser =
  os.getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postContactsOrgContactIdMicrosoftGraphCheckMemberGroups =
  os.postContactsOrgContactIdMicrosoftGraphCheckMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsOrgContactIdMicrosoftGraphCheckMemberObjects =
  os.postContactsOrgContactIdMicrosoftGraphCheckMemberObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsOrgContactIdMicrosoftGraphGetMemberGroups =
  os.postContactsOrgContactIdMicrosoftGraphGetMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsOrgContactIdMicrosoftGraphGetMemberObjects =
  os.postContactsOrgContactIdMicrosoftGraphGetMemberObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsOrgContactIdMicrosoftGraphRestore =
  os.postContactsOrgContactIdMicrosoftGraphRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOf =
  os.getContactsOrgContactIdTransitiveMemberOf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfCount =
  os.getContactsOrgContactIdTransitiveMemberOfCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplication =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplicationCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplicationCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDevice =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDeviceCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDeviceCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroup =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroupCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroupCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContactCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContactCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipal =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUser =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUserCount =
  os.getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUserCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectId =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser =
  os.getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
