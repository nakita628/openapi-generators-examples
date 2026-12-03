import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: v.string(),
        request_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] })),
            ),
            v.maxLength(10),
          ),
        ),
      }),
    )
    .output(v.union([SearchResponseSchema, SearchErrorResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
