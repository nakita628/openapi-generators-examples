import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, CleanseResponseSchema } from '../components'

const t = initTRPC.create()

export const cleanseRouter = t.router({
  postCleanseAddresses: t.procedure
    .input(
      v.object({
        api_key: v.optional(ApiKeyParamSchema),
        query: v.pipe(
          v.string(),
          v.description('Freeform address input to cleanse\n'),
          v.metadata({ examples: ['10 Downing Street, London, SW2A 2BN'] }),
        ),
      }),
    )
    .output(CleanseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
