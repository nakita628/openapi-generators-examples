import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetServiceLinkedRoleDeletionStatus =
  os.getActionGetServiceLinkedRoleDeletionStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetServiceLinkedRoleDeletionStatus =
  os.postActionGetServiceLinkedRoleDeletionStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
