import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AgentResponseSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsAgentGid: t.procedure
    .input(
      v.object({
        agent_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AgentResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
