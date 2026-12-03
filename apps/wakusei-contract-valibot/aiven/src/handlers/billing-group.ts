import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillingGroup = os.getBillingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingGroup = os.postBillingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupIdCredits = os.getBillingGroupBillingGroupIdCredits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBillingGroupBillingGroupIdCredits =
  os.postBillingGroupBillingGroupIdCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupId = os.getBillingGroupBillingGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBillingGroupBillingGroupId = os.putBillingGroupBillingGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBillingGroupBillingGroupId = os.deleteBillingGroupBillingGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingGroupBillingGroupIdEvents = os.getBillingGroupBillingGroupIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv =
  os.getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie =
  os.getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBillingGroupBillingGroupIdInvoiceInvoiceNumber =
  os.getBillingGroupBillingGroupIdInvoiceInvoiceNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines =
  os.getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupIdInvoice = os.getBillingGroupBillingGroupIdInvoice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBillingGroupBillingGroupIdProjectAssignProject =
  os.postBillingGroupBillingGroupIdProjectAssignProject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupBillingGroupIdProjects =
  os.getBillingGroupBillingGroupIdProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingGroupBillingGroupIdProjectsAssign =
  os.postBillingGroupBillingGroupIdProjectsAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
