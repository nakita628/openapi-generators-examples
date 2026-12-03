import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AgentResponseSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsAgentGid: t.procedure
    .input(
      z.object({
        agent_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'behavior_guidance',
              'description',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'resource_subtype',
              'workspace',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AgentResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
