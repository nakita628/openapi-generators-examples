import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsAutocompletionsSchema } from '../components'

const t = initTRPC.create()

export const usAutocompletionsRouter = t.router({
  postUsAutocompletions: t.procedure
    .input(
      z.object({
        case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
        valid_addresses: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .exactOptional(),
        address_prefix: z
          .string()
          .meta({
            description: 'Only accepts numbers and street names in an alphanumeric format.\n',
          }),
        city: z
          .string()
          .meta({
            description:
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          })
          .exactOptional(),
        zip_code: z
          .string()
          .meta({
            description:
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
          })
          .exactOptional(),
        geo_ip_sort: z
          .boolean()
          .meta({
            description:
              'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
          })
          .exactOptional(),
      }),
    )
    .output(UsAutocompletionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
