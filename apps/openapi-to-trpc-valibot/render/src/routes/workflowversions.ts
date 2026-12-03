import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WorkflowVersionWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowversionsRouter = t.router({
  getWorkflowversions: t.procedure
    .input(
      v.object({
        ownerId: v.optional(v.array(v.string())),
        workflowID: v.optional(v.array(v.string())),
        workflowVersionId: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(WorkflowVersionWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowversions: t.procedure
    .input(v.object({ workflowId: v.string(), commit: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowversionsWorkflowVersionId: t.procedure
    .input(v.object({ workflowVersionId: v.string() }))
    .output(
      v.object({
        id: v.string(),
        workflowId: v.string(),
        name: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        status: v.picklist([
          'created',
          'building',
          'registering',
          'build_failed',
          'registration_failed',
          'ready',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
