import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutScheduledUpdateGroupAction =
  os.getActionPutScheduledUpdateGroupAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutScheduledUpdateGroupAction =
  os.postActionPutScheduledUpdateGroupAction.handler(async ({ input }) => { throw new Error('Not implemented') })
