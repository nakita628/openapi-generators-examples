import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FlowWithCursorSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlows: t.procedure
    .input(
      v.object({
        ownerId: v.optional(v.array(v.string())),
        flowSlug: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(FlowWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsFlowId: t.procedure
    .input(v.object({ flowId: v.string() }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
        name: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        workflowId: v.optional(v.string()),
        workflowVersionId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
