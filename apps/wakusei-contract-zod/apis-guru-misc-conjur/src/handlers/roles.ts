import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRolesAccountKindIdentifier = os.getRolesAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRolesAccountKindIdentifier = os.postRolesAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRolesAccountKindIdentifier = os.deleteRolesAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
