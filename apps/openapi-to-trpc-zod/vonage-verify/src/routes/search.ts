import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        format: z.enum(['json', 'xml']),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: z.string(),
        request_ids: z
          .array(z.string().meta({ examples: ['abcdef0123456789abcdef0123456789'] }))
          .max(10)
          .exactOptional(),
      }),
    )
    .output(z.xor([SearchResponseSchema, SearchErrorResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
