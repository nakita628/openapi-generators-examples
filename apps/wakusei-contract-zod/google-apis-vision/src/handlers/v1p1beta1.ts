import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1p1beta1FilesAnnotate = os.postV1p1beta1FilesAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1p1beta1FilesAsyncBatchAnnotate = os.postV1p1beta1FilesAsyncBatchAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1p1beta1ImagesAnnotate = os.postV1p1beta1ImagesAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1p1beta1ImagesAsyncBatchAnnotate =
  os.postV1p1beta1ImagesAsyncBatchAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1p1beta1ParentFilesAnnotate = os.postV1p1beta1ParentFilesAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1p1beta1ParentFilesAsyncBatchAnnotate =
  os.postV1p1beta1ParentFilesAsyncBatchAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1p1beta1ParentImagesAnnotate = os.postV1p1beta1ParentImagesAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1p1beta1ParentImagesAsyncBatchAnnotate =
  os.postV1p1beta1ParentImagesAsyncBatchAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
