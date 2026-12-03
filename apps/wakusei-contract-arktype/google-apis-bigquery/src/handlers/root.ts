import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postResourceGetIamPolicy = os.postResourceGetIamPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourceSetIamPolicy = os.postResourceSetIamPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourceTestIamPermissions = os.postResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
