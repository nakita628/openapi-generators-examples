import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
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
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      destinations: z
        .array(z.string())
        .meta({ description: 'The alias destination e-mail addresses' })
        .exactOptional(),
      email_address: z.string().meta({ description: 'The alias e-mail' }).exactOptional(),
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
    z.object({
      domainName: z.string(),
      emailAddress: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      email_address: z.string().meta({ description: 'Alias e-mail address.' }),
      destinations: z
        .array(z.string())
        .meta({ description: 'The alias destination e-mail addresses' })
        .exactOptional(),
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
    z.object({
      domainName: z.string(),
      emailAddress: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      email_address: z.string().meta({ description: 'Alias e-mail address.' }),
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
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      type: AntiSpamTypesSchema.exactOptional(),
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
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      email_address: z
        .string()
        .meta({
          description:
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
        })
        .exactOptional(),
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
    z.object({
      domainName: z.string(),
      emailAddress: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      email_address: z
        .string()
        .meta({
          description:
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
        }),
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
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      hostname: z.string().meta({ description: 'The smtp domain name' }).exactOptional(),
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
    z.object({
      hostname: z.string().meta({ description: 'Smtp domain name.' }),
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
      enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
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
    z.object({
      hostname: z.string().meta({ description: 'Smtp domain name.' }),
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
