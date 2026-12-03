import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminCourierMessages = os.getAdminCourierMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminCourierMessagesId = os.getAdminCourierMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminIdentities = os.getAdminIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminIdentities = os.postAdminIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminIdentities = os.patchAdminIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminIdentitiesByExternalExternalID =
  os.getAdminIdentitiesByExternalExternalID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminIdentitiesId = os.getAdminIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminIdentitiesId = os.putAdminIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminIdentitiesId = os.deleteAdminIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminIdentitiesId = os.patchAdminIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminIdentitiesIdCredentialsType =
  os.deleteAdminIdentitiesIdCredentialsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminIdentitiesIdSessions = os.getAdminIdentitiesIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminIdentitiesIdSessions = os.deleteAdminIdentitiesIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminRecoveryCode = os.postAdminRecoveryCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminRecoveryLink = os.postAdminRecoveryLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSessions = os.getAdminSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminSessions = os.postAdminSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSessionsId = os.getAdminSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminSessionsId = os.deleteAdminSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminSessionsIdExtend = os.patchAdminSessionsIdExtend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminTestLoginFlows = os.postAdminTestLoginFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
