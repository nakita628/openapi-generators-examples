import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableEbsEncryptionByDefault =
  os.getActionDisableEbsEncryptionByDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableEbsEncryptionByDefault =
  os.postActionDisableEbsEncryptionByDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
