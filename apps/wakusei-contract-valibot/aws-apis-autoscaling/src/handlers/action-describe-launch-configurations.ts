import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLaunchConfigurations =
  os.getActionDescribeLaunchConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLaunchConfigurations =
  os.postActionDescribeLaunchConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
