import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MediaSyncBodySchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMediaSync: t.procedure
    .input(Schema.toStandardSchemaV1(MediaSyncBodySchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaSyncCurrent: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaSyncStatusJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
