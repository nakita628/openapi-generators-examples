import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayslipPayslipID = os.getPayslipPayslipID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayslipPayslipID = os.postPayslipPayslipID.handler(async ({ input }) => { throw new Error('Not implemented') })
