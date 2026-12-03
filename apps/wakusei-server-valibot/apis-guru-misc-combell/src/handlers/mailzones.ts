import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      destinations: v.optional(
        v.pipe(v.array(v.string()), v.description('The alias destination e-mail addresses')),
      ),
      email_address: v.optional(v.pipe(v.string(), v.description('The alias e-mail'))),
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
    v.object({
      domainName: v.string(),
      emailAddress: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
      destinations: v.optional(
        v.pipe(v.array(v.string()), v.description('The alias destination e-mail addresses')),
      ),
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
    v.object({
      domainName: v.string(),
      emailAddress: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      type: v.optional(AntiSpamTypesSchema),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      email_address: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
          ),
        ),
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
    v.object({
      domainName: v.string(),
      emailAddress: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      email_address: v.pipe(
        v.string(),
        v.description(
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
        ),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      hostname: v.optional(v.pipe(v.string(), v.description('The smtp domain name'))),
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
    v.object({
      hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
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
    v.object({
      hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
