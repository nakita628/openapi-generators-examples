import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const deleteRouter = t.router({
  postDelete: t.procedure
    .input(
      z.object({
        org: z
          .string()
          .meta({ description: 'Only points from this organization are deleted.' })
          .exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'Only points from this bucket are deleted.' })
          .exactOptional(),
        orgID: z.string().exactOptional(),
        bucketID: z
          .string()
          .meta({ description: 'Only points from this bucket ID are deleted.' })
          .exactOptional(),
        predicate: z
          .string()
          .meta({
            description: 'InfluxQL-like delete statement',
            examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
          })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
        stop: z.iso.datetime({ offset: true }).meta({ description: 'RFC3339Nano' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
