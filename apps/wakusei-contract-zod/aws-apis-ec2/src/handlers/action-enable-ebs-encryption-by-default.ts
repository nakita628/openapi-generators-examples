import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableEbsEncryptionByDefault =
  os.getActionEnableEbsEncryptionByDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnableEbsEncryptionByDefault =
  os.postActionEnableEbsEncryptionByDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
