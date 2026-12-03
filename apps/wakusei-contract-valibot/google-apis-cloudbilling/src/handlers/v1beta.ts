import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1betaBillingAccountEstimateCostScenario =
  os.postV1betaBillingAccountEstimateCostScenario.handler(async ({ input }) => { throw new Error('Not implemented') })
