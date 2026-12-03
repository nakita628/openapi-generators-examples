import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRedis = os.getRedis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRedis = os.postRedis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRedisRedisId = os.getRedisRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRedisRedisId = os.deleteRedisRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRedisRedisId = os.patchRedisRedisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRedisRedisIdConnectionInfo = os.getRedisRedisIdConnectionInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRedisRedisIdSuspend = os.postRedisRedisIdSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRedisRedisIdResume = os.postRedisRedisIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
