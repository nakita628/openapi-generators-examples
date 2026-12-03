import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CustomSchema,
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  ResponseListResourceSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const setsRouter = t.router({
  getSetsItemlists: t.procedure
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(v.pipe(v.number(), v.integer())),
        sha1: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(ItemListSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetsItemlists: t.procedure
    .input(ItemListSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsItemlistsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetsItemlistsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        list: v.optional(UrlSchema),
        metadata: v.optional(MetadataSchema),
        sha1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sha1 checksum of the list. This will change when the list is mutated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        total: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total amount of items in this set'),
            v.metadata({ examples: [2], readOnly: true }),
          ),
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetsItemlistsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsItemlistsIdIds: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ListOfItemIdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetsItemlistsIdIds: t.procedure
    .input(v.object({ id: v.string(), body: ListOfItemIdsSchema }))
    .output(ResponseListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetsItemlistsIdIdsItemId: t.procedure
    .input(v.object({ id: v.string(), itemId: v.string() }))
    .output(ResponseListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSpotlists: t.procedure
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(SpotListSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetsSpotlists: t.procedure
    .input(ItemListSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSpotlistsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SpotListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetsSpotlistsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        list: v.optional(UrlSchema),
        metadata: v.optional(MetadataSchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        total: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total amount of spots in this set'),
            v.metadata({ examples: [2], readOnly: true }),
          ),
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetsSpotlistsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSpotlistsIdIds: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ListOfItemIdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetsSpotlistsIdIds: t.procedure
    .input(v.object({ id: v.string(), body: ListOfItemIdsSchema }))
    .output(ResponseListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetsSpotlistsIdIdsItemId: t.procedure
    .input(v.object({ id: v.string(), itemId: v.string() }))
    .output(ResponseListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
