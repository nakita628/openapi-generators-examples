import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1EnCoreWebSm = os.getV1EnCoreWebSm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EnCoreWebSmDependencies = os.postV1EnCoreWebSmDependencies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EnCoreWebSmEntities = os.postV1EnCoreWebSmEntities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EnCoreWebSmSentenceDependencies =
  os.postV1EnCoreWebSmSentenceDependencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EnCoreWebSmVersion = os.getV1EnCoreWebSmVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
