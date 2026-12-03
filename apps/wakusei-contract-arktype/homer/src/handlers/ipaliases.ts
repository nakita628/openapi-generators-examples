import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIpaliases = os.getIpaliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpaliases = os.postIpaliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIpaliasesAliasId = os.putIpaliasesAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpaliasesAliasId = os.deleteIpaliasesAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
