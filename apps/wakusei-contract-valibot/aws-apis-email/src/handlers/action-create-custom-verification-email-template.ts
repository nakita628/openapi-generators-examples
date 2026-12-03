import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCustomVerificationEmailTemplate =
  os.getActionCreateCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateCustomVerificationEmailTemplate =
  os.postActionCreateCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
