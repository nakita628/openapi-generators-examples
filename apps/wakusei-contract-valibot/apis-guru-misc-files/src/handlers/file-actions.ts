import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFileActionsBeginUploadPath = os.postFileActionsBeginUploadPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFileActionsCopyPath = os.postFileActionsCopyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileActionsMetadataPath = os.getFileActionsMetadataPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFileActionsMovePath = os.postFileActionsMovePath.handler(async ({ input }) => { throw new Error('Not implemented') })
