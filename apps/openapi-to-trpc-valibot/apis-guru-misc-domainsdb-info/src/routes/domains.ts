import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSearch: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
        domain: v.optional(v.string()),
        zone: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(v.boolean()),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneId: t.procedure
    .input(
      v.object({
        zone_id: v.string(),
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(v.boolean()),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdDownload: t.procedure
    .input(
      v.object({
        zone_id: v.string(),
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdSearch: t.procedure
    .input(
      v.object({
        zone_id: v.string(),
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(v.boolean()),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAdded: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAddedDownload: t.procedure
    .input(v.partial(v.object({ api_key: v.string(), date: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeleted: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeletedDownload: t.procedure
    .input(v.partial(v.object({ api_key: v.string(), date: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesList: t.procedure
    .input(v.partial(v.object({ api_key: v.string() })))
    .output(UpdateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
