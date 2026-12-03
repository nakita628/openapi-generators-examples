import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBundleInstance = os.getActionBundleInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionBundleInstance = os.postActionBundleInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
