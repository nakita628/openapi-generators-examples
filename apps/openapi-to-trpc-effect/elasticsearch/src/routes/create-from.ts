import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesTypesIndexSettingsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
} from '../components'

const t = initTRPC.create()

export const createFromRouter = t.router({
  putCreateFromSourceDest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: TypesIndexNameSchema,
          dest: TypesIndexNameSchema,
          mappings_override: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description: 'Mappings overrides to be applied to the destination index (optional)',
            }),
          ),
          settings_override: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Settings overrides to be applied to the destination index (optional)',
            }),
          ),
          remove_index_blocks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If index blocks should be removed when creating destination index (optional)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateFromSourceDest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: TypesIndexNameSchema,
          dest: TypesIndexNameSchema,
          mappings_override: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description: 'Mappings overrides to be applied to the destination index (optional)',
            }),
          ),
          settings_override: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Settings overrides to be applied to the destination index (optional)',
            }),
          ),
          remove_index_blocks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If index blocks should be removed when creating destination index (optional)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          index: TypesIndexNameSchema,
          shards_acknowledged: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
