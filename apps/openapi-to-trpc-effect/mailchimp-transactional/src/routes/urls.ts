import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TrackingDomainSchema,
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
  UrlsTrackingDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const urlsRouter = t.router({
  postUrlsTrackingDomains: t.procedure
    .input(Schema.toStandardSchemaV1(UrlsTrackingDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(UrlsTrackingDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsAddTrackingDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UrlsAddTrackingDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(TrackingDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsCheckTrackingDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UrlsCheckTrackingDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(TrackingDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsDeleteTrackingDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UrlsDeleteTrackingDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(TrackingDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
