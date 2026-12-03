import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(UrlsTrackingDomainsRequestSchema)
    .output(UrlsTrackingDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsAddTrackingDomain: t.procedure
    .input(UrlsAddTrackingDomainRequestSchema)
    .output(TrackingDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsCheckTrackingDomain: t.procedure
    .input(UrlsCheckTrackingDomainRequestSchema)
    .output(TrackingDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlsDeleteTrackingDomain: t.procedure
    .input(UrlsDeleteTrackingDomainRequestSchema)
    .output(TrackingDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
