import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormFieldSets = os.getFormFieldSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFormFieldSets = os.postFormFieldSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormFieldSetsId = os.getFormFieldSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFormFieldSetsId = os.deleteFormFieldSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFormFieldSetsId = os.patchFormFieldSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
