import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartMessageMoveTask = os.getActionStartMessageMoveTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStartMessageMoveTask = os.postActionStartMessageMoveTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
