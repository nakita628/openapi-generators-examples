import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CodeHexSchema,
  ConfigRequestSchema,
  CustomSchema,
  IdReadOnlySchema,
  ItemProtocolSchema,
  ItemSchema,
  ItemTypeSchema,
  LabelSchema,
  LocationRequestSchema,
  MetadataSchema,
  MoveCountSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItems: t.procedure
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
        after_code: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        before_code: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        from_code: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        until_code: v.optional(v.string()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        code_hex: v.optional(CodeHexSchema),
        is_present: v.optional(v.boolean()),
        label: v.optional(LabelSchema),
        location: v.optional(IdReadOnlySchema),
        metadata: v.optional(v.string()),
        move_count: v.optional(MoveCountSchema),
        protocol: v.optional(ItemProtocolSchema),
        sets: v.optional(IdReadOnlySchema),
        technology: v.optional(TechnologySchema),
        text: v.optional(v.string()),
        time_last_present: v.optional(v.string()),
        time_moved: v.optional(TimeMovedSchema),
        type: v.optional(ItemTypeSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(ItemSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(ItemSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        config_request: v.optional(ConfigRequestSchema),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        location_request: v.optional(LocationRequestSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
