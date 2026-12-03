import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistrations = os.getRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationId = os.getRegistrationsRegistrationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRegistrationsRegistrationId = os.patchRegistrationsRegistrationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistrationsRegistrationIdChildren =
  os.getRegistrationsRegistrationIdChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdCitations =
  os.getRegistrationsRegistrationIdCitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdCitationsCitationId =
  os.getRegistrationsRegistrationIdCitationsCitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdComments =
  os.getRegistrationsRegistrationIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdContributors =
  os.getRegistrationsRegistrationIdContributors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdContributorsUserId =
  os.getRegistrationsRegistrationIdContributorsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdFiles = os.getRegistrationsRegistrationIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistrationsRegistrationIdFilesProvider =
  os.getRegistrationsRegistrationIdFilesProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdFilesProviderPath =
  os.getRegistrationsRegistrationIdFilesProviderPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdForks = os.getRegistrationsRegistrationIdForks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegistrationsRegistrationIdForks = os.postRegistrationsRegistrationIdForks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistrationsRegistrationIdIdentifiers =
  os.getRegistrationsRegistrationIdIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdInstitutions =
  os.getRegistrationsRegistrationIdInstitutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdLinkedNodes =
  os.getRegistrationsRegistrationIdLinkedNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdLogs = os.getRegistrationsRegistrationIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistrationsRegistrationIdViewOnlyLinks =
  os.getRegistrationsRegistrationIdViewOnlyLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdViewOnlyLinksLinkId =
  os.getRegistrationsRegistrationIdViewOnlyLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistrationsRegistrationIdWikis = os.getRegistrationsRegistrationIdWikis.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
