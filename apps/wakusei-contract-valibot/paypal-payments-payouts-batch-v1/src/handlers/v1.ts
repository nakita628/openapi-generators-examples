import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1PaymentsPayouts = os.postV1PaymentsPayouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentsPayoutsId = os.getV1PaymentsPayoutsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentsPayoutsItemPayoutItemId = os.getV1PaymentsPayoutsItemPayoutItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PaymentsPayoutsItemPayoutItemIdCancel =
  os.postV1PaymentsPayoutsItemPayoutItemIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
