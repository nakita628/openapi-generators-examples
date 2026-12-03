import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceCreditSpecification =
  os.getActionModifyInstanceCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyInstanceCreditSpecification =
  os.postActionModifyInstanceCreditSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
