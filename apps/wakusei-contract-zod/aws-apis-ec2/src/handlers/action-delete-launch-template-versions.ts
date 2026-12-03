import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLaunchTemplateVersions =
  os.getActionDeleteLaunchTemplateVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteLaunchTemplateVersions =
  os.postActionDeleteLaunchTemplateVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
