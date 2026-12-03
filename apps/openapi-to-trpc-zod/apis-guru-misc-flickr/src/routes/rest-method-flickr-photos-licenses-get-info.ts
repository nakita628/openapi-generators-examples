import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosLicensesGetInfoRouter = t.router({
  getRestMethodFlickrPhotosLicensesGetInfo: t.procedure
    .input(z.object({ api_key: z.string() }))
    .output(
      z.object({
        licenses: z
          .object({
            license: z
              .array(
                z.object({
                  id: z.int().exactOptional(),
                  name: z.string().exactOptional(),
                  url: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        stat: StatSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
