import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelMessageMoveTask = os.getActionCancelMessageMoveTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelMessageMoveTask = os.postActionCancelMessageMoveTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
