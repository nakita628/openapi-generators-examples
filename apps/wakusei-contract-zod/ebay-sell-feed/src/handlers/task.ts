import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTask = os.getTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTask = os.postTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskTaskId = os.getTaskTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskTaskIdDownloadInputFile = os.getTaskTaskIdDownloadInputFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTaskTaskIdDownloadResultFile = os.getTaskTaskIdDownloadResultFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTaskTaskIdUploadFile = os.postTaskTaskIdUploadFile.handler(async ({ input }) => { throw new Error('Not implemented') })
