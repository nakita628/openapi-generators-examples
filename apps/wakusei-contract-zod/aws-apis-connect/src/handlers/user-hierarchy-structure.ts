import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserHierarchyStructureInstanceId = os.getUserHierarchyStructureInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserHierarchyStructureInstanceId = os.postUserHierarchyStructureInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
