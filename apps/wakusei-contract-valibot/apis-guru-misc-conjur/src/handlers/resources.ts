import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResources = os.getResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesAccount = os.getResourcesAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesAccountKind = os.getResourcesAccountKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesAccountKindIdentifier = os.getResourcesAccountKindIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
