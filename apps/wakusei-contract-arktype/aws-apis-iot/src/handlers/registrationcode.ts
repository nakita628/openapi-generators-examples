import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistrationcode = os.getRegistrationcode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistrationcode = os.deleteRegistrationcode.handler(async ({ input }) => { throw new Error('Not implemented') })
