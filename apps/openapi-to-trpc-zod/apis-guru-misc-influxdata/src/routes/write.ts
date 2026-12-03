import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WritePrecisionSchema } from '../components'

const t = initTRPC.create()

export const writeRouter = t.router({
  postWrite: t.procedure
    .input(
      z.object({
        org: z
          .string()
          .meta({ description: 'All points within batch are written to this organization.' }),
        orgID: z.string().exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'All points within batch are written to this bucket.' }),
        precision: WritePrecisionSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
