import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentScheduleSchemesPaymentScheduleSchemeId =
  os.getPaymentScheduleSchemesPaymentScheduleSchemeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentScheduleSchemes = os.getPaymentScheduleSchemes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentScheduleSchemes = os.postPaymentScheduleSchemes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentScheduleSchemesPaymentScheduleSchemeIdDelete =
  os.postPaymentScheduleSchemesPaymentScheduleSchemeIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
