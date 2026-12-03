import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMasterDisassociate = os.postMasterDisassociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMaster = os.getMaster.handler(async ({ input }) => { throw new Error('Not implemented') })
