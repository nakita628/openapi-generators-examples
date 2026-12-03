import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEmailsUnsubscribe = os.postEmailsUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailsUnsubscribeResubscribe = os.postEmailsUnsubscribeResubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
