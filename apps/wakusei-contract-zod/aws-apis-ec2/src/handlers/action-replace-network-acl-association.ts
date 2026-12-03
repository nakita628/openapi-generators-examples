import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceNetworkAclAssociation =
  os.getActionReplaceNetworkAclAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReplaceNetworkAclAssociation =
  os.postActionReplaceNetworkAclAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
