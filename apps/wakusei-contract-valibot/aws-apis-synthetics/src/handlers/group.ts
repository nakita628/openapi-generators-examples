import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchGroupGroupIdentifierAssociate = os.patchGroupGroupIdentifierAssociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroup = os.postGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupGroupIdentifier = os.getGroupGroupIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupGroupIdentifier = os.deleteGroupGroupIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupGroupIdentifierDisassociate =
  os.patchGroupGroupIdentifierDisassociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupGroupIdentifierResources = os.postGroupGroupIdentifierResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
