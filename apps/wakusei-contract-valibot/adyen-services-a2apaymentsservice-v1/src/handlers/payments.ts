import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentsCancel = os.postPaymentsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsConfirm = os.postPaymentsConfirm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentsDetails = os.postPaymentsDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
