import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV8Artifacts = os.postV8Artifacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV8ArtifactsEvents = os.postV8ArtifactsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV8ArtifactsStatus = os.getV8ArtifactsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV8ArtifactsHash = os.getV8ArtifactsHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV8ArtifactsHash = os.putV8ArtifactsHash.handler(async ({ input }) => { throw new Error('Not implemented') })
