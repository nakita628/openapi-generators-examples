import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1KeysApiCurrentSerial = os.getV1KeysApiCurrentSerial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1KeysApiCustomSerial = os.getV1KeysApiCustomSerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1KeysApiExpirySerial = os.getV1KeysApiExpirySerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1KeysApiFindSerial = os.getV1KeysApiFindSerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApi = os.postV1ProductsApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProductsApi = os.patchV1ProductsApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApiCount = os.postV1ProductsApiCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApiFind = os.postV1ProductsApiFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApiList = os.postV1ProductsApiList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApiSave = os.postV1ProductsApiSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductsApiSerial = os.postV1ProductsApiSerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProductsApiSerial = os.deleteV1ProductsApiSerial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApi = os.postV1SubscriptionsApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsApi = os.putV1SubscriptionsApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SubscriptionsApiCount = os.postV1SubscriptionsApiCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiDisable = os.postV1SubscriptionsApiDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SubscriptionsApiDisable = os.patchV1SubscriptionsApiDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiEnable = os.postV1SubscriptionsApiEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SubscriptionsApiEnable = os.patchV1SubscriptionsApiEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiFind = os.postV1SubscriptionsApiFind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiList = os.postV1SubscriptionsApiList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiSave = os.postV1SubscriptionsApiSave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsApiSerial = os.postV1SubscriptionsApiSerial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SubscriptionsApiSerial = os.deleteV1SubscriptionsApiSerial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
