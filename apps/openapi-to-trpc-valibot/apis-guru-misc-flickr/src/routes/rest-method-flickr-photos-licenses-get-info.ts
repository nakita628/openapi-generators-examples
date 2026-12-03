import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosLicensesGetInfoRouter = t.router({
  getRestMethodFlickrPhotosLicensesGetInfo: t.procedure
    .input(v.object({ api_key: v.string() }))
    .output(
      v.partial(
        v.object({
          licenses: v.partial(
            v.object({
              license: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    url: v.string(),
                  }),
                ),
              ),
            }),
          ),
          stat: StatSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
