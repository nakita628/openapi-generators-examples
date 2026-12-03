import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SREMemorySchema } from '../components'

const t = initTRPC.create()

export const sreAgentRouter = t.router({
  getSreAgentMemories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          service_id: v.string(),
          incident_id: v.string(),
          type: v.picklist(['runbook', 'service_profile', 'incident_playbook']),
        }),
      ),
    )
    .output(v.object({ memories: v.array(SREMemorySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSreAgentMemoriesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        memory: v.object({
          content: v.pipe(v.string(), v.description('The content of the SRE memory.')),
        }),
      }),
    )
    .output(v.object({ memory: SREMemorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSreAgentMemoriesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
