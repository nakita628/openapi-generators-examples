import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreateGroupIfNotExistsFor = os.getCreateGroupIfNotExistsFor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreateGroupIfNotExistsFor = os.postCreateGroupIfNotExistsFor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
