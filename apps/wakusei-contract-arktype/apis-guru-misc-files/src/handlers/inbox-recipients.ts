import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboxRecipients = os.getInboxRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxRecipients = os.postInboxRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
