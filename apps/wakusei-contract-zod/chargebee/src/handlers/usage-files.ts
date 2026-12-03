import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsageFilesUsageFileIdProcessingStatus =
  os.getUsageFilesUsageFileIdProcessingStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsageFilesUploadUrl = os.postUsageFilesUploadUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
