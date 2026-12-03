import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVolumes = os.getVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumes = os.postVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesName = os.getVolumesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVolumesName = os.deleteVolumesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVolumesName = os.patchVolumesName.handler(async ({ input }) => { throw new Error('Not implemented') })
