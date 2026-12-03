import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicensesId = os.getLicensesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLicensesId = os.putLicensesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLicensesId = os.deleteLicensesId.handler(async ({ input }) => { throw new Error('Not implemented') })
