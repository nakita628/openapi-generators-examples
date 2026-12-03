import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBSnapshot = os.getActionCreateDBSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBSnapshot = os.postActionCreateDBSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
