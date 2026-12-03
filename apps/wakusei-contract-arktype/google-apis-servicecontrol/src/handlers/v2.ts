import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ServicesServiceNameCheck = os.postV2ServicesServiceNameCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ServicesServiceNameReport = os.postV2ServicesServiceNameReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
