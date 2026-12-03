import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        after_code: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        before_code: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        from_code: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        until_code: z.string().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        code_hex: CodeHexSchema.exactOptional(),
        is_present: z.boolean().exactOptional(),
        label: LabelSchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        metadata: z.string().exactOptional(),
        move_count: MoveCountSchema.exactOptional(),
        protocol: ItemProtocolSchema.exactOptional(),
        sets: IdReadOnlySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
        text: z.string().exactOptional(),
        time_last_present: z.string().exactOptional(),
        time_moved: TimeMovedSchema.exactOptional(),
        type: ItemTypeSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(ItemSchema).exactOptional() }),
      ),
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
    .input(z.object({ id: z.string() }))
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_request: ConfigRequestSchema.exactOptional(),
        custom: CustomSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        location_request: LocationRequestSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
