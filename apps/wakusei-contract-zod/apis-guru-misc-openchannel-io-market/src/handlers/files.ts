import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiles = os.getFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFiles = os.postFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesByIdOrUrl = os.getFilesByIdOrUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesDownload = os.getFilesDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesUrl = os.postFilesUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
