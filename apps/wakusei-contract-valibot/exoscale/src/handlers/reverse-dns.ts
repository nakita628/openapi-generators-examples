import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReverseDnsElasticIpId = os.getReverseDnsElasticIpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReverseDnsElasticIpId = os.postReverseDnsElasticIpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteReverseDnsElasticIpId = os.deleteReverseDnsElasticIpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReverseDnsInstanceId = os.getReverseDnsInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReverseDnsInstanceId = os.postReverseDnsInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReverseDnsInstanceId = os.deleteReverseDnsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
