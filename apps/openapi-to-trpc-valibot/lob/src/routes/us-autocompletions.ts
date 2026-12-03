import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsAutocompletionsSchema } from '../components'

const t = initTRPC.create()

export const usAutocompletionsRouter = t.router({
  postUsAutocompletions: t.procedure
    .input(
      v.object({
        case: v.optional(v.picklist(['upper', 'proper']), 'upper'),
        valid_addresses: v.optional(v.union([v.literal(true), v.literal(false)]), false),
        address_prefix: v.pipe(
          v.string(),
          v.description('Only accepts numbers and street names in an alphanumeric format.\n'),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            ),
          ),
        ),
        zip_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
            ),
          ),
        ),
        geo_ip_sort: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
            ),
          ),
        ),
      }),
    )
    .output(UsAutocompletionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
