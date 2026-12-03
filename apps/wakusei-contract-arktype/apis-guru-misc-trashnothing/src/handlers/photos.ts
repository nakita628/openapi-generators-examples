import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPhotos = os.postPhotos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhotosMultiple = os.getPhotosMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePhotosPhotoId = os.deletePhotosPhotoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhotosPhotoIdRotate = os.postPhotosPhotoIdRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
