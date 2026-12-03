import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlobs = os.getBlobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlobs = os.postBlobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlobsId = os.getBlobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlobsId = os.deleteBlobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlobsIdDownloadFilename = os.getBlobsIdDownloadFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBlobsIdUpload = os.postBlobsIdUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
