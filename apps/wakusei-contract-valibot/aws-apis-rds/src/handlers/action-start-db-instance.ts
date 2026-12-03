import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartDBInstance = os.getActionStartDBInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartDBInstance = os.postActionStartDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
