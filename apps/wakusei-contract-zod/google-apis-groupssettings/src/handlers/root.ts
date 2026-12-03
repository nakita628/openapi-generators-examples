import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupUniqueId = os.getGroupUniqueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupUniqueId = os.putGroupUniqueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupUniqueId = os.patchGroupUniqueId.handler(async ({ input }) => { throw new Error('Not implemented') })
