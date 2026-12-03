import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListMFADevices = os.getActionListMFADevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListMFADevices = os.postActionListMFADevices.handler(async ({ input }) => { throw new Error('Not implemented') })
