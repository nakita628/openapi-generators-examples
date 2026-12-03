import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyReservedInstances = os.getActionModifyReservedInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyReservedInstances = os.postActionModifyReservedInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
