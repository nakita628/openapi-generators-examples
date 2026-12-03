import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPresets = os.getPresets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPresetsPresetId = os.getPresetsPresetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPresetsPresetId = os.putPresetsPresetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePresetsPresetId = os.deletePresetsPresetId.handler(async ({ input }) => { throw new Error('Not implemented') })
