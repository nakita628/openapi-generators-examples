import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiles = os.getFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFiles = os.postFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesId = os.getFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFilesId = os.putFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesId = os.deleteFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesIdDownload = os.getFilesIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesIdDownloadExtension = os.getFilesIdDownloadExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
