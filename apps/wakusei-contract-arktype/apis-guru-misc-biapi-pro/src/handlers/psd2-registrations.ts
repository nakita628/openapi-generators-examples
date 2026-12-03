import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPsd2Registrations = os.getPsd2Registrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPsd2RegistrationsIdPsd2Registration =
  os.getPsd2RegistrationsIdPsd2Registration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPsd2RegistrationsIdPsd2registrationLogs =
  os.getPsd2RegistrationsIdPsd2registrationLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
