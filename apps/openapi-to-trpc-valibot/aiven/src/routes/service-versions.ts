import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServiceVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceVersionsRouter = t.router({
  getServiceVersions: t.procedure
    .input(
      v.object({
        visible_until: v.optional(
          v.picklist(['end-of-availability', 'end-of-life']),
          'end-of-availability',
        ),
      }),
    )
    .output(ListServiceVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
