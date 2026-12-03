import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBInstance = os.getActionModifyDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBInstance = os.postActionModifyDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
