import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DownloadDefaultKeyPairRequestSchema,
  DownloadDefaultKeyPairResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DownloadDefaultKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128DownloadDefaultKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadDefaultKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(DownloadDefaultKeyPairResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
