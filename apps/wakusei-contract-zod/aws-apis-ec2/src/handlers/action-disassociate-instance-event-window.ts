import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateInstanceEventWindow =
  os.getActionDisassociateInstanceEventWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateInstanceEventWindow =
  os.postActionDisassociateInstanceEventWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
