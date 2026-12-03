import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVerifiedAccessInstance =
  os.getActionDeleteVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVerifiedAccessInstance =
  os.postActionDeleteVerifiedAccessInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
