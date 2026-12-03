import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putOrderRequiresDeliveryAcceptance = os.putOrderRequiresDeliveryAcceptance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
