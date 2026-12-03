import { initTRPC, TRPCError } from '@trpc/server'
import {
  DownloadDefaultKeyPairRequestSchema,
  DownloadDefaultKeyPairResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DownloadDefaultKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128DownloadDefaultKeyPair: t.procedure
    .input(DownloadDefaultKeyPairRequestSchema)
    .output(DownloadDefaultKeyPairResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
