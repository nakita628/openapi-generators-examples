import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']).exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProviderExternalIdApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderExternalIdApplicationsApplicationId: t.procedure
    .input(
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
        application_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
