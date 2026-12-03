import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VersionV1VersionRequestSchema, VersionV1VersionResponseSchema } from '../components'

const t = initTRPC.create()

export const versionV1VersionRouter = t.router({
  postVersionV1VersionVersion: t.procedure
    .input(Schema.toStandardSchemaV1(VersionV1VersionRequestSchema))
    .output(Schema.toStandardSchemaV1(VersionV1VersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
