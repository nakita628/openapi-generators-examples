import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomers = os.getCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomers = os.postCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersId = os.getCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersId = os.putCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersId = os.deleteCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersIdLeadSource = os.getCustomersIdLeadSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersIdLeadSource = os.putCustomersIdLeadSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersIdLeadSource = os.deleteCustomersIdLeadSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersIdTimeline = os.getCustomersIdTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomersIdTimeline = os.postCustomersIdTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersIdTimelineMessageId = os.getCustomersIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomersIdTimelineMessageId = os.deleteCustomersIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersIdUpcomingInvoices = os.getCustomersIdUpcomingInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
