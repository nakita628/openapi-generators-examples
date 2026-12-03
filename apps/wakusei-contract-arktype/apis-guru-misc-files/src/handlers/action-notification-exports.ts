import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActionNotificationExports = os.postActionNotificationExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionNotificationExportsId = os.getActionNotificationExportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
