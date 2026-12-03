import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Account'],
    summary: 'Retrieve all accounts you own',
    successDescription: 'OK.',
  })
  .input(
    z.object({
      provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']).exactOptional(),
      page_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      _embedded: z.array(GetAllAccountResponseSchema).exactOptional(),
      _links: z
        .object({
          first: z
            .object({
              href: z
                .string()
                .meta({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
          last: z
            .object({
              href: z
                .string()
                .meta({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
          next: z
            .object({
              href: z
                .string()
                .meta({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
          prev: z
            .object({
              href: z
                .string()
                .meta({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
          self: z
            .object({
              href: z
                .string()
                .meta({
                  examples: [
                    'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      page_number: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
      page_size: z
        .int()
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProviderExternalIdApplications = os
  .route({
    method: 'POST',
    path: '/{provider}/{external_id}/applications',
    tags: ['Application'],
    summary: 'Link application to an account',
    successDescription: 'OK.',
  })
  .input(
    z.object({
      provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: z.string(),
      application: z
        .string()
        .meta({
          description:
            'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
          examples: ['applicationId'],
        }),
    }),
  )
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProviderExternalIdApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/{provider}/{external_id}/applications/{application_id}',
    tags: ['Application'],
    summary: 'Unlink application from an account',
    successStatus: 204,
    successDescription: 'No Content.',
  })
  .input(
    z.object({
      provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: z.string(),
      application_id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
