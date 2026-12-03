import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUploads = os.postUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsReport = os.postUploadsReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsValidateDocument = os.postUploadsValidateDocument.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUploadsId = os.getUploadsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUploadsIdDownload = os.getUploadsIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
