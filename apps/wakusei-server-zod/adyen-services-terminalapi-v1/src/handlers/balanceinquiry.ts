import { os } from '@orpc/server'
import { BalanceInquiryRequestSchema, BalanceInquiryResponseSchema } from '../components'

export const postBalanceinquiry = os
  .route({
    method: 'POST',
    path: '/balanceinquiry',
    summary: 'BalanceInquiry Request',
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
    successDescription:
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  })
  .input(BalanceInquiryRequestSchema)
  .output(BalanceInquiryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
