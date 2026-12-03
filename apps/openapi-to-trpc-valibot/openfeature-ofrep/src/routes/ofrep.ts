import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BulkEvaluationSuccessSchema,
  ContextSchema,
  ServerEvaluationSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const ofrepRouter = t.router({
  postOfrepV1EvaluateFlagsKey: t.procedure
    .input(v.object({ key: v.string(), context: ContextSchema }))
    .output(ServerEvaluationSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfrepV1EvaluateFlags: t.procedure
    .input(
      v.object({
        flagConfigEtag: v.optional(v.string()),
        flagConfigLastModified: v.optional(
          v.union([
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
        context: ContextSchema,
      }),
    )
    .output(BulkEvaluationSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
