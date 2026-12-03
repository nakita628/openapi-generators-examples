import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1MediaResourceName = os.getV1MediaResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Spaces = os.getV1Spaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Spaces = os.postV1Spaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SpacesFindDirectMessage = os.getV1SpacesFindDirectMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SpacesSetup = os.postV1SpacesSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Name = os.putV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCompleteImport = os.postV1NameCompleteImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAttachmentsUpload = os.postV1ParentAttachmentsUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentMembers = os.getV1ParentMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentMembers = os.postV1ParentMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentMessages = os.getV1ParentMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentMessages = os.postV1ParentMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReactions = os.getV1ParentReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentReactions = os.postV1ParentReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
