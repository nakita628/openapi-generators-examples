import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDangling = os.getDangling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDanglingIndexUuid = os.postDanglingIndexUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDanglingIndexUuid = os.deleteDanglingIndexUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
