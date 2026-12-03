import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLaunchTemplateVersion = os.getActionCreateLaunchTemplateVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLaunchTemplateVersion =
  os.postActionCreateLaunchTemplateVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
