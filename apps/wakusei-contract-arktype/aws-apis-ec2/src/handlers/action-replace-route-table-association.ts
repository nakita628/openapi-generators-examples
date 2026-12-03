import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceRouteTableAssociation =
  os.getActionReplaceRouteTableAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReplaceRouteTableAssociation =
  os.postActionReplaceRouteTableAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
