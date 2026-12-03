import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionOrganizationActivityList: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationActivityListHtml: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationAutocomplete: t.procedure
    .input(
      v.object({
        q: v.optional(v.string(), 'ministry'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationFollowerCount: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationFollowerList: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationList: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationListForUser: t.procedure
    .input(v.object({ permission: v.optional(v.string(), '"edit_group"') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationRevisionList: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationShow: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), 'ministry-of-agriculture'),
        include_datasets: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityList: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), 'grizzly-bear-population-units'),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 31),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityListHtml: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), 'grizzly-bear-population-units'),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 31),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageAutocomplete: t.procedure
    .input(
      v.object({
        q: v.optional(v.string(), '"Okanagan Lake"'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageList: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRelationshipsList: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), 'grizzly-bear-population-units'),
        id2: v.optional(v.string(), 'important-fossil-areas'),
        rel: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRevisionList: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'grizzly-bear-population-units') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageSearch: t.procedure
    .input(v.object({ q: v.optional(v.string(), '"Okanagan Lake"') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageShow: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'grizzly-bear-population-units') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionRelatedList: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          dataset: v.string(),
          type_filter: v.string(),
          sort: v.string(),
          featured: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), 'format:csv'),
        fields: v.optional(v.string()),
        order_by: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceShow: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817'),
        include_tracking: v.optional(v.boolean(), false),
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
