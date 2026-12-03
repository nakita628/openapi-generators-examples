import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListEntitiesForPolicy = os.getActionListEntitiesForPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListEntitiesForPolicy = os.postActionListEntitiesForPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
