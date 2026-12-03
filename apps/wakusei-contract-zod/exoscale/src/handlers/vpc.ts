import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putVpcVpcIdSubnetSubnetIdAttach = os.putVpcVpcIdSubnetSubnetIdAttach.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVpcVpcIdRoute = os.getVpcVpcIdRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVpc = os.getVpc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVpc = os.postVpc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVpcVpcIdSubnetSubnetIdRoute = os.getVpcVpcIdSubnetSubnetIdRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVpcVpcIdSubnetSubnetIdRoute = os.postVpcVpcIdSubnetSubnetIdRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVpcVpcIdSubnet = os.getVpcVpcIdSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVpcVpcIdSubnet = os.postVpcVpcIdSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVpcVpcIdSubnetSubnetIdRouteId = os.deleteVpcVpcIdSubnetSubnetIdRouteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVpcVpcIdSubnetId = os.getVpcVpcIdSubnetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVpcVpcIdSubnetId = os.putVpcVpcIdSubnetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVpcVpcIdSubnetId = os.deleteVpcVpcIdSubnetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVpcVpcIdSubnetSubnetIdDetach = os.putVpcVpcIdSubnetSubnetIdDetach.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVpcId = os.getVpcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVpcId = os.putVpcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVpcId = os.deleteVpcId.handler(async ({ input }) => { throw new Error('Not implemented') })
