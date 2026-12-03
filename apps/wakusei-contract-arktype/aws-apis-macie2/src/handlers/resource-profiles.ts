import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourceProfilesArtifactsResourceArn =
  os.getResourceProfilesArtifactsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourceProfilesDetectionsResourceArn =
  os.getResourceProfilesDetectionsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchResourceProfilesDetectionsResourceArn =
  os.patchResourceProfilesDetectionsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
