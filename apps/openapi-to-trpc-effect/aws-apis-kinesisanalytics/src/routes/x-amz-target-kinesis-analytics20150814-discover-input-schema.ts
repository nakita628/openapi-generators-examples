import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DiscoverInputSchemaRequestSchema, DiscoverInputSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DiscoverInputSchemaRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DiscoverInputSchema: t.procedure
    .input(Schema.toStandardSchemaV1(DiscoverInputSchemaRequestSchema))
    .output(Schema.toStandardSchemaV1(DiscoverInputSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
