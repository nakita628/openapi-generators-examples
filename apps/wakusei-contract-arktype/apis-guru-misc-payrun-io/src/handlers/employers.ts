import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmployers = os.getEmployers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmployers = os.postEmployers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmployersSummary = os.getEmployersSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmployersTagTagId = os.getEmployersTagTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmployersTags = os.getEmployersTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmployersEffectiveDate = os.getEmployersEffectiveDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmployersEffectiveDateSummary = os.getEmployersEffectiveDateSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
