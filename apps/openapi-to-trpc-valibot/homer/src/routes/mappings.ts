import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdResponseSchema,
  MappingFieldsResponseSchema,
  MappingListResponseSchema,
  MappingResponseSchema,
  MappingSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const mappingsRouter = t.router({
  getMappings: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[profile]': v.string(),
          'filter[hepid]': v.pipe(v.number(), v.integer()),
          'filter[hep_alias]': v.string(),
        }),
      ),
    )
    .output(MappingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMappings: t.procedure
    .input(MappingSchemaSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingsMappingId: t.procedure
    .input(v.object({ mappingId: v.string() }))
    .output(MappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMappingsMappingId: t.procedure
    .input(
      v.object({
        mappingId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        hep_alias: v.optional(v.string()),
        partid: v.optional(v.pipe(v.number(), v.integer())),
        version: v.optional(v.pipe(v.number(), v.integer())),
        retention: v.optional(v.pipe(v.number(), v.integer())),
        partition_step: v.optional(v.pipe(v.number(), v.integer())),
        create_index: v.optional(v.object({})),
        create_table: v.optional(v.string()),
        correlation_mapping: v.optional(v.object({})),
        fields_mapping: v.optional(v.object({})),
        fields_settings: v.optional(v.object({})),
        schema_mapping: v.optional(v.object({})),
        schema_settings: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMappingsMappingId: t.procedure.input(v.object({ mappingId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMappingsFields: t.procedure
    .input(v.object({ hepid: v.pipe(v.number(), v.integer()), profile: v.string() }))
    .output(MappingFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
