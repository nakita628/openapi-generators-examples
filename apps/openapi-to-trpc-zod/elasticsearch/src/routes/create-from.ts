import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesTypesIndexSettingsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
} from '../components'

const t = initTRPC.create()

export const createFromRouter = t.router({
  putCreateFromSourceDest: t.procedure
    .input(
      z.object({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        mappings_override: TypesMappingTypeMappingSchema.meta({
          description: 'Mappings overrides to be applied to the destination index (optional)',
        }).exactOptional(),
        settings_override: IndicesTypesIndexSettingsSchema.meta({
          description: 'Settings overrides to be applied to the destination index (optional)',
        }).exactOptional(),
        remove_index_blocks: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If index blocks should be removed when creating destination index (optional)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateFromSourceDest: t.procedure
    .input(
      z.object({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        mappings_override: TypesMappingTypeMappingSchema.meta({
          description: 'Mappings overrides to be applied to the destination index (optional)',
        }).exactOptional(),
        settings_override: IndicesTypesIndexSettingsSchema.meta({
          description: 'Settings overrides to be applied to the destination index (optional)',
        }).exactOptional(),
        remove_index_blocks: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If index blocks should be removed when creating destination index (optional)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        index: TypesIndexNameSchema,
        shards_acknowledged: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
