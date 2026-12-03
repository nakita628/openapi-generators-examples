import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVerifiedAccessInstance =
  os.getActionCreateVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateVerifiedAccessInstance =
  os.postActionCreateVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
