import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSnapshots = os.getActionCreateSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateSnapshots = os.postActionCreateSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
