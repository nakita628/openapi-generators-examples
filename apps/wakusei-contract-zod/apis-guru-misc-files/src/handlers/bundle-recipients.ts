import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBundleRecipients = os.getBundleRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBundleRecipients = os.postBundleRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
