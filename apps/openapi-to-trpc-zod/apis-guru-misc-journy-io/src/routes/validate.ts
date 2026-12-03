import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z
            .object({ permissions: z.array(z.string()) })
            .meta({ description: 'Validation of API Key' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
