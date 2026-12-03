import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatutoryDeductions = os.getStatutoryDeductions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatutoryDeductionsId = os.getStatutoryDeductionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
