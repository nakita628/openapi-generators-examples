import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHoursOfOperationsSummaryInstanceId =
  os.getHoursOfOperationsSummaryInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
