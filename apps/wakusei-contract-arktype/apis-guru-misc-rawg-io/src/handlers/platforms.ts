import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlatforms = os.getPlatforms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformsListsParents = os.getPlatformsListsParents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformsId = os.getPlatformsId.handler(async ({ input }) => { throw new Error('Not implemented') })
