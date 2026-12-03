import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVolumes = os.getVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumes = os.postVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesVolumeId = os.getVolumesVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVolumesVolumeId = os.deleteVolumesVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesByNameName = os.getVolumesByNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
