import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV3 = os.postV3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3Batch = os.postV3Batch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Health = os.getV3Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Version = os.getV3Version.handler(async ({ input }) => { throw new Error('Not implemented') })
