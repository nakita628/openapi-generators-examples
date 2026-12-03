import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLabels = os.getLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLabels = os.postLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsId = os.getLabelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLabelsId = os.putLabelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelsId = os.deleteLabelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLabelsId = os.patchLabelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
