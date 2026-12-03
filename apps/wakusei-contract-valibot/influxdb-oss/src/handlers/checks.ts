import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChecks = os.getChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChecks = os.postChecks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecksCheckID = os.getChecksCheckID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChecksCheckID = os.putChecksCheckID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecksCheckID = os.deleteChecksCheckID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChecksCheckID = os.patchChecksCheckID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecksCheckIDLabels = os.getChecksCheckIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChecksCheckIDLabels = os.postChecksCheckIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecksCheckIDLabelsLabelID = os.deleteChecksCheckIDLabelsLabelID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecksCheckIDQuery = os.getChecksCheckIDQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
