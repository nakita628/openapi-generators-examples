import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateRouter = t.router({
  postGroupsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(255)
          .meta({ examples: ['Designers'] }),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An icon or emoji to use as the group icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the group icon in hex format.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: GroupSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
