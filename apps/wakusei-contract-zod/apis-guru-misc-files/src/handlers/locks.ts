import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocksPath = os.getLocksPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocksPath = os.postLocksPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocksPath = os.deleteLocksPath.handler(async ({ input }) => { throw new Error('Not implemented') })
