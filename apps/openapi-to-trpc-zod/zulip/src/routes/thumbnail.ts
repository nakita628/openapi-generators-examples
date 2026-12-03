import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const thumbnailRouter = t.router({
  getThumbnailStatusRealmIdStrFilename: t.procedure
    .input(z.object({ realm_id_str: z.int(), filename: z.string() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            has_thumbnail: z
              .boolean()
              .meta({ description: 'A boolean indicating whether the thumbnail exists.\n' }),
          })
          .meta({ examples: [{ msg: '', result: 'success', has_thumbnail: true }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
