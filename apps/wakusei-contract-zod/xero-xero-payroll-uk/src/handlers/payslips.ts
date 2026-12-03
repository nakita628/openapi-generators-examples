import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayslips = os.getPayslips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPayslipsPayslipID = os.getPayslipsPayslipID.handler(async ({ input }) => { throw new Error('Not implemented') })
