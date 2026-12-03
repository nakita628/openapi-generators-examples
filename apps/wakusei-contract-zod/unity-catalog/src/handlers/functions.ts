import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFunctions = os.getFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctions = os.postFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsName = os.getFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFunctionsName = os.deleteFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFunctionsName = os.patchFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
