import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SREMemorySchema } from '../components'

const t = initTRPC.create()

export const sreAgentRouter = t.router({
  getSreAgentMemories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        service_id: z.string().exactOptional(),
        incident_id: z.string().exactOptional(),
        type: z.enum(['runbook', 'service_profile', 'incident_playbook']).exactOptional(),
      }),
    )
    .output(z.object({ memories: z.array(SREMemorySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSreAgentMemoriesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        memory: z.object({
          content: z.string().meta({ description: 'The content of the SRE memory.' }),
        }),
      }),
    )
    .output(z.object({ memory: SREMemorySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSreAgentMemoriesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
