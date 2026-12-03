import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomerUpdated = os.postCustomerUpdated.handler(async ({ input }) => { throw new Error('Not implemented') })
