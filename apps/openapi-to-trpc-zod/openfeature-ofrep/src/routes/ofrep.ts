import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BulkEvaluationSuccessSchema,
  ContextSchema,
  ServerEvaluationSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const ofrepRouter = t.router({
  postOfrepV1EvaluateFlagsKey: t.procedure
    .input(z.object({ key: z.string(), context: ContextSchema }))
    .output(ServerEvaluationSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfrepV1EvaluateFlags: t.procedure
    .input(
      z.object({
        flagConfigEtag: z.string().exactOptional(),
        flagConfigLastModified: z
          .xor([z.int().min(0), z.iso.datetime({ offset: true })])
          .exactOptional(),
        context: ContextSchema,
      }),
    )
    .output(BulkEvaluationSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
