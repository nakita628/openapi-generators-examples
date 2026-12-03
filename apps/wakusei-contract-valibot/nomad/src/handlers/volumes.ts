import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVolumes = os.getVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumes = os.postVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesExternal = os.getVolumesExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVolumesSnapshot = os.getVolumesSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVolumesSnapshot = os.postVolumesSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVolumesSnapshot = os.deleteVolumesSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
