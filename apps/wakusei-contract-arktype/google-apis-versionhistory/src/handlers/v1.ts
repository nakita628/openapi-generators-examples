import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1ParentChannels = os.getV1ParentChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentPlatforms = os.getV1ParentPlatforms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReleases = os.getV1ParentReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentVersions = os.getV1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
