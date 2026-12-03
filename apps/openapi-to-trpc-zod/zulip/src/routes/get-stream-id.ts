import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const getStreamIdRouter = t.router({
  getGetStreamId: t.procedure
    .input(z.object({ stream: z.string() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            stream_id: z
              .int()
              .meta({ description: 'The ID of the given channel.\n' })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
