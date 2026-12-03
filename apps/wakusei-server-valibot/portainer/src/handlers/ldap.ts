import { os } from '@orpc/server'
import { LdapCheckPayloadSchema } from '../components'

export const postLdapCheck = os
  .route({
    method: 'POST',
    path: '/ldap/check',
    tags: ['ldap'],
    summary: 'Test LDAP connectivity',
    description: 'Test LDAP connectivity using LDAP details\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(LdapCheckPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
