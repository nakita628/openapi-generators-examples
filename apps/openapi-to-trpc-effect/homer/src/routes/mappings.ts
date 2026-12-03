import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[hepid]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'filter[hep_alias]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMappings: t.procedure
    .input(Schema.toStandardSchemaV1(MappingSchemaSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingsMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MappingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMappingsMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mappingId: Schema.String,
          guid: Schema.optionalKey(Schema.String),
          profile: Schema.optionalKey(Schema.String),
          hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hep_alias: Schema.optionalKey(Schema.String),
          partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          partition_step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          create_index: Schema.optionalKey(Schema.Struct({})),
          create_table: Schema.optionalKey(Schema.String),
          correlation_mapping: Schema.optionalKey(Schema.Struct({})),
          fields_mapping: Schema.optionalKey(Schema.Struct({})),
          fields_settings: Schema.optionalKey(Schema.Struct({})),
          schema_mapping: Schema.optionalKey(Schema.Struct({})),
          schema_settings: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMappingsMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingsFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hepid: Schema.Number.check(Schema.isInt()), profile: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
