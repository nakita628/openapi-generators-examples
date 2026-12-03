import { initTRPC, TRPCError } from '@trpc/server'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  postMetadataList: t.procedure
    .input(MetadataListRequestSchema)
    .output(MetadataListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataAdd: t.procedure
    .input(MetadataAddRequestSchema)
    .output(MetadataResponseDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataUpdate: t.procedure
    .input(MetadataUpdateRequestSchema)
    .output(MetadataResponseDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataDelete: t.procedure
    .input(MetadataDeleteRequestSchema)
    .output(MetadataResponseDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
