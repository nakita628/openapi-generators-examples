import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateInstanceEventWindow =
  os.getActionAssociateInstanceEventWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateInstanceEventWindow =
  os.postActionAssociateInstanceEventWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
