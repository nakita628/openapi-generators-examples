import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBInstance = os.getActionCreateDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBInstance = os.postActionCreateDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
