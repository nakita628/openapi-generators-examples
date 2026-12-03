import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutCompositeAlarm = os.getActionPutCompositeAlarm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutCompositeAlarm = os.postActionPutCompositeAlarm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
