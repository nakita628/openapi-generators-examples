import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperations = os.getOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOperations = os.postOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOperations = os.deleteOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOperations = os.patchOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperationsId = os.getOperationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOperationsId = os.deleteOperationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOperationsId = os.patchOperationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
