import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMembershipsId = os.getMembershipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMembershipsId = os.putMembershipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMembershipsId = os.deleteMembershipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
