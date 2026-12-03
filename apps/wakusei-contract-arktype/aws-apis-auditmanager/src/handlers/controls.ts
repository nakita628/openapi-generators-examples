import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postControls = os.postControls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getControlsControlId = os.getControlsControlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putControlsControlId = os.putControlsControlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteControlsControlId = os.deleteControlsControlId.handler(async ({ input }) => { throw new Error('Not implemented') })
