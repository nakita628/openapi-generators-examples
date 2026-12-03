import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUploadsGeneratePresignedPutJson = os.postUploadsGeneratePresignedPutJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUploadsCompleteExternalUploadJson =
  os.postUploadsCompleteExternalUploadJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsCreateMultipartJson = os.postUploadsCreateMultipartJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUploadsBatchPresignMultipartPartsJson =
  os.postUploadsBatchPresignMultipartPartsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsAbortMultipartJson = os.postUploadsAbortMultipartJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUploadsCompleteMultipartJson = os.postUploadsCompleteMultipartJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
