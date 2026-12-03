import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1ParentDeliveryData = os.getV1beta1ParentDeliveryData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
