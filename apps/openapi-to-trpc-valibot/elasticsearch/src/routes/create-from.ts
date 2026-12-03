import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesTypesIndexSettingsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
} from '../components'

const t = initTRPC.create()

export const createFromRouter = t.router({
  putCreateFromSourceDest: t.procedure
    .input(
      v.object({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        mappings_override: v.optional(
          v.pipe(
            TypesMappingTypeMappingSchema,
            v.description('Mappings overrides to be applied to the destination index (optional)'),
          ),
        ),
        settings_override: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Settings overrides to be applied to the destination index (optional)'),
          ),
        ),
        remove_index_blocks: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If index blocks should be removed when creating destination index (optional)',
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateFromSourceDest: t.procedure
    .input(
      v.object({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        mappings_override: v.optional(
          v.pipe(
            TypesMappingTypeMappingSchema,
            v.description('Mappings overrides to be applied to the destination index (optional)'),
          ),
        ),
        settings_override: v.optional(
          v.pipe(
            IndicesTypesIndexSettingsSchema,
            v.description('Settings overrides to be applied to the destination index (optional)'),
          ),
        ),
        remove_index_blocks: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If index blocks should be removed when creating destination index (optional)',
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
