import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionApplyEnvironmentManagedAction =
  os.getActionApplyEnvironmentManagedAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionApplyEnvironmentManagedAction =
  os.postActionApplyEnvironmentManagedAction.handler(async ({ input }) => { throw new Error('Not implemented') })
