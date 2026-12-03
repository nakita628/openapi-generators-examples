import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterInstancesWithLoadBalancer =
  os.getActionRegisterInstancesWithLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterInstancesWithLoadBalancer =
  os.postActionRegisterInstancesWithLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
