import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNotificationConfiguration =
  os.getActionDeleteNotificationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteNotificationConfiguration =
  os.postActionDeleteNotificationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
