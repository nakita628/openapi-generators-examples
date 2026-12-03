import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTrafficMirrorFilterRule =
  os.getActionDeleteTrafficMirrorFilterRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTrafficMirrorFilterRule =
  os.postActionDeleteTrafficMirrorFilterRule.handler(async ({ input }) => { throw new Error('Not implemented') })
