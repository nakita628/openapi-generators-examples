import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSshKeyName = os.getSshKeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSshKeyName = os.deleteSshKeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSshKey = os.getSshKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSshKey = os.postSshKey.handler(async ({ input }) => { throw new Error('Not implemented') })
