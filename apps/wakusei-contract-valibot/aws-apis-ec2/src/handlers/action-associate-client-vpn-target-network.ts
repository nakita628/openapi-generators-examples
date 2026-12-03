import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateClientVpnTargetNetwork =
  os.getActionAssociateClientVpnTargetNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateClientVpnTargetNetwork =
  os.postActionAssociateClientVpnTargetNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
