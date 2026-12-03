import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateCustomVerificationEmailTemplate =
  os.getActionUpdateCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateCustomVerificationEmailTemplate =
  os.postActionUpdateCustomVerificationEmailTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
