import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVolumes = os.getVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumes = os.postVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesVolumeID = os.getVolumesVolumeID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVolumesVolumeID = os.deleteVolumesVolumeID.handler(async ({ input }) => { throw new Error('Not implemented') })
