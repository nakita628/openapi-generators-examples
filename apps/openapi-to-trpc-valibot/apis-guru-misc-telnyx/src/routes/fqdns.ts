import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateFqdnRequestSchema, FqdnSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const fqdnsRouter = t.router({
  getFqdns: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[connection_id]': v.optional(v.string()),
        'filter[fqdn]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        'filter[port]': v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5060] })),
        ),
        'filter[dns_record_type]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['a'] }))),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FqdnSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFqdns: t.procedure
    .input(CreateFqdnRequestSchema)
    .output(v.partial(v.object({ data: FqdnSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFqdnsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
    .output(v.partial(v.object({ data: FqdnSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFqdnsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
    .output(v.partial(v.object({ data: FqdnSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFqdnsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the FQDN connection to which this IP should be attached.'),
          ),
        ),
        dns_record_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
            ),
            v.metadata({ examples: ['a'] }),
          ),
        ),
        fqdn: v.optional(
          v.pipe(
            v.string(),
            v.description('FQDN represented by this resource.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        port: v.pipe(
          v.optional(v.nullable(v.pipe(v.number(), v.integer())), 5060),
          v.description('Port to use when connecting to this FQDN.'),
          v.metadata({ examples: [5060] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FqdnSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
