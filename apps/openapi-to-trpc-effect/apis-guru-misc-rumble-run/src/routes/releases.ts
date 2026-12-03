import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ComponentVersionSchema } from '../components'

const t = initTRPC.create()

export const releasesRouter = t.router({
  getReleasesAgentVersion: t.procedure
    .output(Schema.toStandardSchemaV1(ComponentVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReleasesPlatformVersion: t.procedure
    .output(Schema.toStandardSchemaV1(ComponentVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReleasesScannerVersion: t.procedure
    .output(Schema.toStandardSchemaV1(ComponentVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
