import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.object({
        provider: v.optional(v.picklist(['messenger', 'viber_service_msg', 'whatsapp'])),
        page_number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.metadata({ examples: [1] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProviderExternalIdApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderExternalIdApplicationsApplicationId: t.procedure
    .input(
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
        application_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
