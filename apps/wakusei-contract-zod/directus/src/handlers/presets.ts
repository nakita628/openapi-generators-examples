import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPresets = os.getPresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPresets = os.postPresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePresets = os.deletePresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPresets = os.patchPresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPresetsId = os.getPresetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePresetsId = os.deletePresetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPresetsId = os.patchPresetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
