import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetEbsEncryptionByDefault = os.getActionGetEbsEncryptionByDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetEbsEncryptionByDefault = os.postActionGetEbsEncryptionByDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
