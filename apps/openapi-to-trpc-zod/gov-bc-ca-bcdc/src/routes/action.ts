import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionOrganizationActivityList: t.procedure
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationActivityListHtml: t.procedure
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationAutocomplete: t.procedure
    .input(
      z.object({
        q: z.string().default('ministry').exactOptional(),
        limit: z.int().default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationFollowerCount: t.procedure
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationFollowerList: t.procedure
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationList: t.procedure
    .input(
      z.object({
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationListForUser: t.procedure
    .input(z.object({ permission: z.string().default('"edit_group"').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationRevisionList: t.procedure
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationShow: t.procedure
    .input(
      z.object({
        id: z.string().default('ministry-of-agriculture').exactOptional(),
        include_datasets: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityList: t.procedure
    .input(
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(31).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityListHtml: t.procedure
    .input(
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(31).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageAutocomplete: t.procedure
    .input(
      z.object({
        q: z.string().default('"Okanagan Lake"').exactOptional(),
        limit: z.int().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageList: t.procedure
    .input(
      z.object({
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRelationshipsList: t.procedure
    .input(
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        id2: z.string().default('important-fossil-areas').exactOptional(),
        rel: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRevisionList: t.procedure
    .input(z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageSearch: t.procedure
    .input(z.object({ q: z.string().default('"Okanagan Lake"').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageShow: t.procedure
    .input(z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionRelatedList: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        dataset: z.string().exactOptional(),
        type_filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        featured: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceSearch: t.procedure
    .input(
      z.object({
        query: z.string().default('format:csv').exactOptional(),
        fields: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceShow: t.procedure
    .input(
      z.object({
        id: z.string().default('e6c8bb1d-3726-418b-9b7e-1d97a9bbb817').exactOptional(),
        include_tracking: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionStatusShow: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionTagList: t.procedure
    .input(
      z.object({
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
