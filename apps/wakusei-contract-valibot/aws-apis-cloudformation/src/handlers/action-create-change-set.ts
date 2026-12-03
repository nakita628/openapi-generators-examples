import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateChangeSet = os.getActionCreateChangeSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateChangeSet = os.postActionCreateChangeSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
