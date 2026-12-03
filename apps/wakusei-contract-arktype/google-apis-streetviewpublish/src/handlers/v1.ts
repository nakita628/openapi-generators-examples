import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Photo = os.postV1Photo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PhotoId = os.putV1PhotoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PhotoPhotoId = os.getV1PhotoPhotoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PhotoPhotoId = os.deleteV1PhotoPhotoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PhotoStartUpload = os.postV1PhotoStartUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PhotoSequence = os.postV1PhotoSequence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PhotoSequenceSequenceId = os.getV1PhotoSequenceSequenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1PhotoSequenceSequenceId = os.deleteV1PhotoSequenceSequenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PhotoSequenceStartUpload = os.postV1PhotoSequenceStartUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PhotoSequences = os.getV1PhotoSequences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Photos = os.getV1Photos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PhotosBatchDelete = os.postV1PhotosBatchDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PhotosBatchGet = os.getV1PhotosBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PhotosBatchUpdate = os.postV1PhotosBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
