import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DagWarningCollectionSchema } from '../components'

const t = initTRPC.create()

export const dagWarningsRouter = t.router({
  getDagWarnings: t.procedure
    .input(
      z.object({
        dag_id: z.string().exactOptional(),
        warning_type: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(DagWarningCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
