import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessInstanceLoggingConfiguration =
  os.getActionModifyVerifiedAccessInstanceLoggingConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessInstanceLoggingConfiguration =
  os.postActionModifyVerifiedAccessInstanceLoggingConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
