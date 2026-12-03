import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema, 'false'),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        docs: v.pipe(
          v.array(GlobalMgetResponseItemSchema),
          v.description(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      v.object({
        preference: v.optional(v.string()),
        realtime: v.optional(v.boolean(), true),
        refresh: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        stored_fields: v.optional(TypesFieldsSchema, 'false'),
        docs: v.optional(
          v.pipe(
            v.array(GlobalMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            TypesIdsSchema,
            v.description(
              'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        docs: v.pipe(
          v.array(GlobalMgetResponseItemSchema),
          v.description(
            'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
