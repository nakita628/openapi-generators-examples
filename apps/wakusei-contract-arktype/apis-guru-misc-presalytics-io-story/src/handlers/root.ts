import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getId = os.getId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putId = os.putId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteId = os.deleteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdAnalytics = os.getIdAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdCollaborators = os.getIdCollaborators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdCollaborators = os.postIdCollaborators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype =
  os.getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postIdCollaboratorsInactive = os.postIdCollaboratorsInactive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdCollaboratorsStoryCollaboratorUserid =
  os.getIdCollaboratorsStoryCollaboratorUserid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIdCollaboratorsStoryCollaboratorUserid =
  os.putIdCollaboratorsStoryCollaboratorUserid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdCollaboratorsStoryCollaboratorUserid =
  os.deleteIdCollaboratorsStoryCollaboratorUserid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdEvents = os.getIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdEvents = os.postIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdFile = os.postIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdFileOoxmlAutomationId = os.getIdFileOoxmlAutomationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIdFileOoxmlAutomationId = os.deleteIdFileOoxmlAutomationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdMessages = os.getIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdMessages = os.postIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdOutline = os.getIdOutline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdOutline = os.postIdOutline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdPublic = os.getIdPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdReveal = os.getIdReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdSessions = os.getIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdSessions = os.postIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdStatus = os.getIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
