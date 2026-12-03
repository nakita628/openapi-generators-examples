import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfigSchema,
  GarbageCollectionConfigSchema,
  StorageConfigSchema,
  VersionConfigSchema,
} from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(ConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigVersion: t.procedure.output(VersionConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigStorage: t.procedure.output(StorageConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigGarbageCollection: t.procedure.output(GarbageCollectionConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
