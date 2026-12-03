import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyTrafficMirrorFilterRule =
  os.getActionModifyTrafficMirrorFilterRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyTrafficMirrorFilterRule =
  os.postActionModifyTrafficMirrorFilterRule.handler(async ({ input }) => { throw new Error('Not implemented') })
