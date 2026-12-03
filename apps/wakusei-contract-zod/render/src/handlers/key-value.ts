import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeyValue = os.getKeyValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeyValue = os.postKeyValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeyValueRedisId = os.getKeyValueRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeyValueRedisId = os.deleteKeyValueRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchKeyValueRedisId = os.patchKeyValueRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeyValueRedisIdConnectionInfo = os.getKeyValueRedisIdConnectionInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKeyValueRedisIdSuspend = os.postKeyValueRedisIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKeyValueRedisIdResume = os.postKeyValueRedisIdResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
