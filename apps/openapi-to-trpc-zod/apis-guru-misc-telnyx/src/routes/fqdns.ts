import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateFqdnRequestSchema, FqdnSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const fqdnsRouter = t.router({
  getFqdns: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[connection_id]': z.string().exactOptional(),
        'filter[fqdn]': z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        'filter[port]': z
          .int()
          .meta({ examples: [5060] })
          .exactOptional(),
        'filter[dns_record_type]': z
          .string()
          .meta({ examples: ['a'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FqdnSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFqdns: t.procedure
    .input(CreateFqdnRequestSchema)
    .output(z.object({ data: FqdnSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFqdnsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
    .output(z.object({ data: FqdnSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFqdnsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
    .output(z.object({ data: FqdnSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFqdnsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['1517907029795014409'] }),
        connection_id: z
          .string()
          .meta({ description: 'ID of the FQDN connection to which this IP should be attached.' })
          .exactOptional(),
        dns_record_type: z
          .string()
          .meta({
            description:
              "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
            examples: ['a'],
          })
          .exactOptional(),
        fqdn: z
          .string()
          .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] })
          .exactOptional(),
        port: z
          .int()
          .nullable()
          .default(5060)
          .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FqdnSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
