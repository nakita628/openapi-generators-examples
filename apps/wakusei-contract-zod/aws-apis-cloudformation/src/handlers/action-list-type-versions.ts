import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListTypeVersions = os.getActionListTypeVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListTypeVersions = os.postActionListTypeVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
