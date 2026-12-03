import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessInstance =
  os.getActionModifyVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessInstance =
  os.postActionModifyVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
