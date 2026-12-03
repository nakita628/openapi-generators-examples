import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutNotificationConfiguration =
  os.getActionPutNotificationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutNotificationConfiguration =
  os.postActionPutNotificationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
