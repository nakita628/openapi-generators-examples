import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcesArnTags = os.getResourcesArnTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putResourcesArnTags = os.putResourcesArnTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchResourcesArnTags = os.patchResourcesArnTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesSearch = os.postResourcesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
