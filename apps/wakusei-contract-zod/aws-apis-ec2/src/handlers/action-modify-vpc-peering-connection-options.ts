import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcPeeringConnectionOptions =
  os.getActionModifyVpcPeeringConnectionOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVpcPeeringConnectionOptions =
  os.postActionModifyVpcPeeringConnectionOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
