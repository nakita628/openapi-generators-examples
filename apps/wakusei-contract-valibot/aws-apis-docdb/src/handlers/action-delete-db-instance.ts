import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBInstance = os.getActionDeleteDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBInstance = os.postActionDeleteDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
