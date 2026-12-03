import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachInstances = os.getActionDetachInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDetachInstances = os.postActionDetachInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
