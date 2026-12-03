import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateApplicationResourceLifecycle =
  os.getActionUpdateApplicationResourceLifecycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateApplicationResourceLifecycle =
  os.postActionUpdateApplicationResourceLifecycle.handler(async ({ input }) => { throw new Error('Not implemented') })
