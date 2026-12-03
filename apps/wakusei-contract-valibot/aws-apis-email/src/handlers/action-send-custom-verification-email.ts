import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSendCustomVerificationEmail = os.getActionSendCustomVerificationEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSendCustomVerificationEmail =
  os.postActionSendCustomVerificationEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
