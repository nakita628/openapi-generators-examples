import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      provider: v.optional(v.picklist(['messenger', 'viber_service_msg', 'whatsapp'])),
      page_number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ examples: [1], default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        _embedded: v.array(GetAllAccountResponseSchema),
        _links: v.partial(
          v.object({
            first: v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  }),
                ),
              }),
            ),
            last: v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                    ],
                  }),
                ),
              }),
            ),
            next: v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                    ],
                  }),
                ),
              }),
            ),
            prev: v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  }),
                ),
              }),
            ),
            self: v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  }),
                ),
              }),
            ),
          }),
        ),
        page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      }),
    ),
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
    v.object({
      provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: v.string(),
      application: v.pipe(
        v.string(),
        v.description(
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        ),
        v.metadata({ examples: ['applicationId'] }),
      ),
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
    v.object({
      provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
      external_id: v.string(),
      application_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
