import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessagesMetadataFilters: t.procedure
    .output(EndpointPostMessagesMetadataFiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetMessagesIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesIDMetadata: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetMessagesIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesIDMetadata: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostMessagesIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesIDMetadataCollections: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointGetMessagesIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
