import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetPlatformApplicationAttributes =
  os.getActionGetPlatformApplicationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetPlatformApplicationAttributes =
  os.postActionGetPlatformApplicationAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
