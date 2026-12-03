import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEdgeGroups = os.getEdgeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEdgeGroups = os.postEdgeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeGroupsId = os.getEdgeGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEdgeGroupsId = os.putEdgeGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEdgeGroupsId = os.deleteEdgeGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
