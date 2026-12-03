import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFileUploads = os.getFileUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFileUploads = os.postFileUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileUploadsId = os.getFileUploadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
