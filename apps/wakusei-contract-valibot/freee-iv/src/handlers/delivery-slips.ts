import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeliverySlips = os.getDeliverySlips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeliverySlips = os.postDeliverySlips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeliverySlipsTemplates = os.getDeliverySlipsTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeliverySlipsId = os.getDeliverySlipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDeliverySlipsId = os.putDeliverySlipsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDeliverySlipsIdCancel = os.putDeliverySlipsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDeliverySlipsIdUncancel = os.putDeliverySlipsIdUncancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
