import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfigSchema,
  GarbageCollectionConfigSchema,
  StorageConfigSchema,
  VersionConfigSchema,
} from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(Schema.toStandardSchemaV1(ConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigVersion: t.procedure.output(Schema.toStandardSchemaV1(VersionConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigStorage: t.procedure.output(Schema.toStandardSchemaV1(StorageConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigGarbageCollection: t.procedure
    .output(Schema.toStandardSchemaV1(GarbageCollectionConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
