import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSubscriptionCanceledWithBackdating =
  os.postSubscriptionCanceledWithBackdating.handler(async ({ input }) => { throw new Error('Not implemented') })
