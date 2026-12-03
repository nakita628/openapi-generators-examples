import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, CleanseResponseSchema } from '../components'

const t = initTRPC.create()

export const cleanseRouter = t.router({
  postCleanseAddresses: t.procedure
    .input(
      z.object({
        api_key: ApiKeyParamSchema.exactOptional(),
        query: z
          .string()
          .meta({
            description: 'Freeform address input to cleanse\n',
            examples: ['10 Downing Street, London, SW2A 2BN'],
          }),
      }),
    )
    .output(CleanseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
