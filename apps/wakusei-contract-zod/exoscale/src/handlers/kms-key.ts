import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postKmsKeyIdDisableKeyRotation = os.postKmsKeyIdDisableKeyRotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKmsKeyId = os.getKmsKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdEnable = os.postKmsKeyIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKmsKeyIdListKeyRotations = os.getKmsKeyIdListKeyRotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKmsKeyIdEnableKeyRotation = os.postKmsKeyIdEnableKeyRotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKmsKeyIdRotate = os.postKmsKeyIdRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdDecrypt = os.postKmsKeyIdDecrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdDisable = os.postKmsKeyIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdEncrypt = os.postKmsKeyIdEncrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKmsKey = os.getKmsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKey = os.postKmsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdScheduleDeletion = os.postKmsKeyIdScheduleDeletion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKmsKeyIdReEncrypt = os.postKmsKeyIdReEncrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdReplicate = os.postKmsKeyIdReplicate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKmsKeyIdCancelDeletion = os.postKmsKeyIdCancelDeletion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKmsKeyIdGenerateDataKey = os.postKmsKeyIdGenerateDataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
