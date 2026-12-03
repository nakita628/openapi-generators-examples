import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLaunchTemplateVersions =
  os.getActionDescribeLaunchTemplateVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLaunchTemplateVersions =
  os.postActionDescribeLaunchTemplateVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
