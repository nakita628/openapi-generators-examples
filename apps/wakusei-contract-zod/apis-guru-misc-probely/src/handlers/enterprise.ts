import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEnterpriseAuthObtain = os.postEnterpriseAuthObtain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnterpriseAuthRefresh = os.postEnterpriseAuthRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEnterpriseAuthRevoke = os.postEnterpriseAuthRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnterpriseAuthVerify = os.postEnterpriseAuthVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
