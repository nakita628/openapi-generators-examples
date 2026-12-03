import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  postV0DataPath: t.procedure
    .input(z.object({ path: z.string(), pretty: z.boolean().exactOptional() }))
    .output(
      z.intersection(
        z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
