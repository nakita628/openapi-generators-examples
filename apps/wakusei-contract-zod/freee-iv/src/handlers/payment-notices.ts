import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentNotices = os.getPaymentNotices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentNotices = os.postPaymentNotices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentNoticesTemplates = os.getPaymentNoticesTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentNoticesId = os.getPaymentNoticesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaymentNoticesId = os.putPaymentNoticesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaymentNoticesIdCancel = os.putPaymentNoticesIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPaymentNoticesIdUncancel = os.putPaymentNoticesIdUncancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
