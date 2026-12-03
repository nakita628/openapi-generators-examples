import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphDomainDnsRecordCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordSchema,
} from '../components'

const t = initTRPC.create()

export const domainDnsRecordsRouter = t.router({
  getDomainDnsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainDnsRecords: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domainDnsRecord-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'domainDnsRecord-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domainDnsRecord-id': Schema.String,
          body: MicrosoftGraphDomainDnsRecordSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
