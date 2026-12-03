import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AgentResponseSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsAgentGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AgentResponseSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
