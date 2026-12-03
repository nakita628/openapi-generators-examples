import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetLaunchTemplateData = os.getActionGetLaunchTemplateData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetLaunchTemplateData = os.postActionGetLaunchTemplateData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
