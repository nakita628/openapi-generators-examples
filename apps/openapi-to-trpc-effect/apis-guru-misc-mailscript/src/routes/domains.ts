import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  GetAllDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllDomainsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(Schema.toStandardSchemaV1(AddDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsVerifyDomain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsVerifyDomain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckDomainVerifySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
