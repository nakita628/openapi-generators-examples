import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollectionsPaymentPromises = os.getCollectionsPaymentPromises.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollectionsPaymentPromises = os.postCollectionsPaymentPromises.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel =
  os.postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCollectionsPaymentPromisesCollectionsPaymentPromiseId =
  os.getCollectionsPaymentPromisesCollectionsPaymentPromiseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsPaymentPromisesCollectionsPaymentPromiseId =
  os.postCollectionsPaymentPromisesCollectionsPaymentPromiseId.handler(async ({ input }) => { throw new Error('Not implemented') })
