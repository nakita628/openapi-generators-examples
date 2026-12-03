import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSearch: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
        domain: z.string().exactOptional(),
        zone: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.boolean().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneId: t.procedure
    .input(
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.boolean().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdDownload: t.procedure
    .input(
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdSearch: t.procedure
    .input(
      z.object({
        zone_id: z.string(),
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.boolean().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAdded: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAddedDownload: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeleted: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeletedDownload: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesList: t.procedure
    .input(z.object({ api_key: z.string().exactOptional() }))
    .output(UpdateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
