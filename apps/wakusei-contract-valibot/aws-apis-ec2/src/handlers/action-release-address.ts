import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReleaseAddress = os.getActionReleaseAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReleaseAddress = os.postActionReleaseAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
