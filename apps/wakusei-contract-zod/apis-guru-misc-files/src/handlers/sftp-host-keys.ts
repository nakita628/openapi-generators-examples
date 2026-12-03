import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSftpHostKeys = os.getSftpHostKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSftpHostKeys = os.postSftpHostKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSftpHostKeysId = os.getSftpHostKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSftpHostKeysId = os.deleteSftpHostKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSftpHostKeysId = os.patchSftpHostKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
