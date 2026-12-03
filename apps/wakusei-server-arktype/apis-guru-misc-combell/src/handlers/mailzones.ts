import { os } from '@orpc/server'
import { type } from 'arktype'
import { AntiSpamTypesSchema, MailZoneSchema } from '../components'

export const getMailzonesDomainName = os
  .route({
    method: 'GET',
    path: '/mailzones/{domainName}',
    tags: ['Mail zones'],
    summary: 'Get the mail zone.',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
    }),
  )
  .output(MailZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMailzonesDomainNameAliases = os
  .route({
    method: 'POST',
    path: '/mailzones/{domainName}/aliases',
    tags: ['Mail zones'],
    summary: 'Create a new alias',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
      'email_address?': type('string').describe('The alias e-mail'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailzonesDomainNameAliasesEmailAddress = os
  .route({
    method: 'PUT',
    path: '/mailzones/{domainName}/aliases/{emailAddress}',
    tags: ['Mail zones'],
    summary: 'Configure a alias',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      emailAddress: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe('Alias e-mail address.'),
      'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMailzonesDomainNameAliasesEmailAddress = os
  .route({
    method: 'DELETE',
    path: '/mailzones/{domainName}/aliases/{emailAddress}',
    tags: ['Mail zones'],
    summary: 'Delete a alias',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      emailAddress: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe('Alias e-mail address.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailzonesDomainNameAntispam = os
  .route({
    method: 'PUT',
    path: '/mailzones/{domainName}/antispam',
    tags: ['Mail zones'],
    summary: 'Configure anti-spam for mail zone',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      'type?': AntiSpamTypesSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMailzonesDomainNameCatchall = os
  .route({
    method: 'POST',
    path: '/mailzones/{domainName}/catchall',
    tags: ['Mail zones'],
    summary: 'Create a catch-all on the mail zone',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      'email_address?': type('string').describe(
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMailzonesDomainNameCatchallEmailAddress = os
  .route({
    method: 'DELETE',
    path: '/mailzones/{domainName}/catchall/{emailAddress}',
    tags: ['Mail zones'],
    summary: 'Delete a catch-all on the mail zone',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      emailAddress: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe(
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMailzonesDomainNameSmtpdomains = os
  .route({
    method: 'POST',
    path: '/mailzones/{domainName}/smtpdomains',
    tags: ['Mail zones'],
    summary: 'Create an extra smtp domain',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      'hostname?': type('string').describe('The smtp domain name'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailzonesDomainNameSmtpdomainsHostname = os
  .route({
    method: 'PUT',
    path: '/mailzones/{domainName}/smtpdomains/{hostname}',
    tags: ['Mail zones'],
    summary: 'Configure an extra smtp domain',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      hostname: type('string').describe('Smtp domain name.'),
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
      'enabled?': type('boolean').describe('Enabled'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMailzonesDomainNameSmtpdomainsHostname = os
  .route({
    method: 'DELETE',
    path: '/mailzones/{domainName}/smtpdomains/{hostname}',
    tags: ['Mail zones'],
    summary: 'Delete an extra smtp domain',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      hostname: type('string').describe('Smtp domain name.'),
      domainName: type('string'),
      domain_name: type('string').describe('Mail zone domain name.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
