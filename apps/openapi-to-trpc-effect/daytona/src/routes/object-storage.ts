import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StorageAccessDtoSchema } from '../components'

const t = initTRPC.create()

export const objectStorageRouter = t.router({
  getObjectStoragePushAccess: t.procedure
    .output(Schema.toStandardSchemaV1(StorageAccessDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
