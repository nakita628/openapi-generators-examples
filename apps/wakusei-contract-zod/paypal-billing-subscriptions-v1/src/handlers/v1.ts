import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1BillingPlans = os.getV1BillingPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingPlans = os.postV1BillingPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BillingPlansId = os.getV1BillingPlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BillingPlansId = os.patchV1BillingPlansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingPlansIdActivate = os.postV1BillingPlansIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingPlansIdDeactivate = os.postV1BillingPlansIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingPlansIdUpdatePricingSchemes =
  os.postV1BillingPlansIdUpdatePricingSchemes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingSubscriptions = os.postV1BillingSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BillingSubscriptionsId = os.getV1BillingSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BillingSubscriptionsId = os.patchV1BillingSubscriptionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionsIdRevise = os.postV1BillingSubscriptionsIdRevise.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionsIdSuspend = os.postV1BillingSubscriptionsIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionsIdCancel = os.postV1BillingSubscriptionsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionsIdActivate = os.postV1BillingSubscriptionsIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionsIdCapture = os.postV1BillingSubscriptionsIdCapture.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BillingSubscriptionsIdTransactions =
  os.getV1BillingSubscriptionsIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
