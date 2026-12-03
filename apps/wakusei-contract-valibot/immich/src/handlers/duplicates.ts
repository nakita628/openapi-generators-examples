import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDuplicates = os.getDuplicates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDuplicates = os.deleteDuplicates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDuplicatesResolve = os.postDuplicatesResolve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDuplicatesId = os.deleteDuplicatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
