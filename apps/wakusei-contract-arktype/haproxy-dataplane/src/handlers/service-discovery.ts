import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceDiscoveryAws = os.getServiceDiscoveryAws.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceDiscoveryAws = os.postServiceDiscoveryAws.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceDiscoveryAwsId = os.getServiceDiscoveryAwsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServiceDiscoveryAwsId = os.putServiceDiscoveryAwsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServiceDiscoveryAwsId = os.deleteServiceDiscoveryAwsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceDiscoveryConsul = os.getServiceDiscoveryConsul.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServiceDiscoveryConsul = os.postServiceDiscoveryConsul.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceDiscoveryConsulId = os.getServiceDiscoveryConsulId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServiceDiscoveryConsulId = os.putServiceDiscoveryConsulId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServiceDiscoveryConsulId = os.deleteServiceDiscoveryConsulId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
