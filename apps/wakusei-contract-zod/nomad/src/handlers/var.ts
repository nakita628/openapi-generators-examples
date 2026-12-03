import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVarPath = os.getVarPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVarPath = os.postVarPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVarPath = os.putVarPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVarPath = os.deleteVarPath.handler(async ({ input }) => { throw new Error('Not implemented') })
