import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContentSourceSectionJson = os.getContentSourceSectionJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContentSourceSectionTimePeriodJson =
  os.getContentSourceSectionTimePeriodJson.handler(async ({ input }) => { throw new Error('Not implemented') })
