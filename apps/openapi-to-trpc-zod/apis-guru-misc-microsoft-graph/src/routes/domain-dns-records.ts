import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphDomainDnsRecordCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordSchema,
} from '../components'

const t = initTRPC.create()

export const domainDnsRecordsRouter = t.router({
  getDomainDnsRecords: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'isOptional',
              'isOptional desc',
              'label',
              'label desc',
              'recordType',
              'recordType desc',
              'supportedService',
              'supportedService desc',
              'ttl',
              'ttl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainDnsRecords: t.procedure
    .input(MicrosoftGraphDomainDnsRecordSchema)
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({
        'domainDnsRecord-id': z.string(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(z.object({ 'domainDnsRecord-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({ 'domainDnsRecord-id': z.string(), body: MicrosoftGraphDomainDnsRecordSchema }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
