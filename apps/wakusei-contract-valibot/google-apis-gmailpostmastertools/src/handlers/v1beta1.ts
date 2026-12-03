import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Domains = os.getV1beta1Domains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentTrafficStats = os.getV1beta1ParentTrafficStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
