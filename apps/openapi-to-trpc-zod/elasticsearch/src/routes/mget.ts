import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesFieldsSchema,
  TypesIdsSchema,
  TypesRoutingSchema,
} from '../components'

const t = initTRPC.create()

export const mgetRouter = t.router({
  getMget: t.procedure
    .input(
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.default('false').exactOptional(),
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        docs: z
          .array(GlobalMgetResponseItemSchema)
          .meta({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      z.object({
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        stored_fields: TypesFieldsSchema.default('false').exactOptional(),
        docs: z
          .array(GlobalMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: TypesIdsSchema.meta({
          description:
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        docs: z
          .array(GlobalMgetResponseItemSchema)
          .meta({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
