import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDefaultCreditSpecification =
  os.getActionModifyDefaultCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyDefaultCreditSpecification =
  os.postActionModifyDefaultCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
