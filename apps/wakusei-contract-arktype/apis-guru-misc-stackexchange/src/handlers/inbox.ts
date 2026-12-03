import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInbox = os.getInbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxUnread = os.getInboxUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
