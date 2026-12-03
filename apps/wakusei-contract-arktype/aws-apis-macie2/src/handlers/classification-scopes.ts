import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassificationScopesId = os.getClassificationScopesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchClassificationScopesId = os.patchClassificationScopesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationScopes = os.getClassificationScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
