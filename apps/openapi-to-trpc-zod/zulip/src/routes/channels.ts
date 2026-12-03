import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsCreate: t.procedure
    .output(
      z
        .intersection(
          JsonSuccessBaseSchema,
          z.strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            id: z
              .int()
              .meta({ description: 'The ID of the newly created channel.' })
              .exactOptional(),
          }),
        )
        .meta({ examples: [{ result: 'success', msg: '', id: 50 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
