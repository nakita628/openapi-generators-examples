import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStandards = os.getStandards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStandardsId = os.putStandardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStandardsScoresResourceType = os.getStandardsScoresResourceType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStandardsScoresResourceTypeId = os.getStandardsScoresResourceTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
