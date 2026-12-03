import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelImageLaunchPermission = os.getActionCancelImageLaunchPermission.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelImageLaunchPermission =
  os.postActionCancelImageLaunchPermission.handler(async ({ input }) => { throw new Error('Not implemented') })
