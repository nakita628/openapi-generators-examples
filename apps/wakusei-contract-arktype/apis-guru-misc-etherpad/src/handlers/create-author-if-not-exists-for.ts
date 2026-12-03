import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreateAuthorIfNotExistsFor = os.getCreateAuthorIfNotExistsFor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreateAuthorIfNotExistsFor = os.postCreateAuthorIfNotExistsFor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
