import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMaster = os.getMaster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMaster = os.postMaster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMasterDisassociate = os.postMasterDisassociate.handler(async ({ input }) => { throw new Error('Not implemented') })
