import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomerCrmProviderCreated = os.postCustomerCrmProviderCreated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
