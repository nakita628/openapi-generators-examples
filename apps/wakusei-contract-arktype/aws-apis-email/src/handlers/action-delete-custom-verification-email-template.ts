import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteCustomVerificationEmailTemplate =
  os.getActionDeleteCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteCustomVerificationEmailTemplate =
  os.postActionDeleteCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
