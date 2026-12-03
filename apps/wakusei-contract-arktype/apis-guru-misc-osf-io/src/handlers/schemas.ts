import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemasRegistrations = os.getSchemasRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemasRegistrationsRegistrationSchemaId =
  os.getSchemasRegistrationsRegistrationSchemaId.handler(async ({ input }) => { throw new Error('Not implemented') })
