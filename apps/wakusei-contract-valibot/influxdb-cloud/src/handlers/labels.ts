import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLabels = os.getLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLabels = os.postLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsLabelID = os.getLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelsLabelID = os.deleteLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLabelsLabelID = os.patchLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
