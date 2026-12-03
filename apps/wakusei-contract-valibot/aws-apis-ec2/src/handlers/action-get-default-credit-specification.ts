import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetDefaultCreditSpecification =
  os.getActionGetDefaultCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetDefaultCreditSpecification =
  os.postActionGetDefaultCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
