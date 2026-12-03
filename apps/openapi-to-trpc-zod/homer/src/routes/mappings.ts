import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z.int().exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
      }),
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
    .input(z.object({ mappingId: z.string() }))
    .output(MappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMappingsMappingId: t.procedure
    .input(
      z.object({
        mappingId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        hep_alias: z.string().exactOptional(),
        partid: z.int().exactOptional(),
        version: z.int().exactOptional(),
        retention: z.int().exactOptional(),
        partition_step: z.int().exactOptional(),
        create_index: z.object({}).exactOptional(),
        create_table: z.string().exactOptional(),
        correlation_mapping: z.object({}).exactOptional(),
        fields_mapping: z.object({}).exactOptional(),
        fields_settings: z.object({}).exactOptional(),
        schema_mapping: z.object({}).exactOptional(),
        schema_settings: z.object({}).exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMappingsMappingId: t.procedure.input(z.object({ mappingId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMappingsFields: t.procedure
    .input(z.object({ hepid: z.int(), profile: z.string() }))
    .output(MappingFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
