import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceCredentials = os.getServiceCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceCredentialsId = os.getServiceCredentialsId.handler(async ({ input }) => { throw new Error('Not implemented') })
