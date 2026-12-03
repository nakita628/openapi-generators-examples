import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceEventStartTime =
  os.getActionModifyInstanceEventStartTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyInstanceEventStartTime =
  os.postActionModifyInstanceEventStartTime.handler(async ({ input }) => { throw new Error('Not implemented') })
