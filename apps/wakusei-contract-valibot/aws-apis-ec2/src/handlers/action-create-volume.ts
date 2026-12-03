import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVolume = os.getActionCreateVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateVolume = os.postActionCreateVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
