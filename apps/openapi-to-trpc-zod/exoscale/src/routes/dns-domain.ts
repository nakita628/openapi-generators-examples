import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DnsDomainRecordSchema, DnsDomainSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dnsDomainRouter = t.router({
  getDnsDomainDomainIdRecord: t.procedure
    .input(z.object({ 'domain-id': z.uuid() }))
    .output(z.object({ 'dns-domain-records': z.array(DnsDomainRecordSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsDomainDomainIdRecord: t.procedure
    .input(
      z.object({
        'domain-id': z.uuid(),
        name: z.string().meta({ description: 'DNS domain record name' }),
        type: z
          .enum([
            'NS',
            'CAA',
            'NAPTR',
            'POOL',
            'A',
            'HINFO',
            'CNAME',
            'SSHFP',
            'SRV',
            'AAAA',
            'MX',
            'TXT',
            'ALIAS',
            'URL',
          ])
          .meta({ description: 'DNS domain record type' }),
        content: z.string().meta({ description: 'DNS domain record content' }),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomain: t.procedure
    .output(z.object({ 'dns-domains': z.array(DnsDomainSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsDomain: t.procedure
    .input(
      z
        .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
        .meta({ description: 'DNS Domain' }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainDomainIdRecordRecordId: t.procedure
    .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
    .output(DnsDomainRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsDomainDomainIdRecordRecordId: t.procedure
    .input(
      z.object({
        'domain-id': z.uuid(),
        'record-id': z.uuid(),
        name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
        content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsDomainDomainIdRecordRecordId: t.procedure
    .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainIdZone: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ 'zone-file': z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsDomainId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DnsDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsDomainId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
