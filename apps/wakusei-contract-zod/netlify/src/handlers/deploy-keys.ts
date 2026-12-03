import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeployKeys = os.getDeployKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeployKeys = os.postDeployKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeployKeysKeyId = os.getDeployKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeployKeysKeyId = os.deleteDeployKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
