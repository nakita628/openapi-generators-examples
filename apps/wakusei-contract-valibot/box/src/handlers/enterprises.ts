import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnterprisesEnterpriseIdDevicePinners =
  os.getEnterprisesEnterpriseIdDevicePinners.handler(async ({ input }) => { throw new Error('Not implemented') })
