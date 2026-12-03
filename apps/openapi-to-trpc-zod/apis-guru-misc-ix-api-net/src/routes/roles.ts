import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        name: z.string().exactOptional(),
        contact: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesId: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).meta({ examples: ['id1,id2,id3'] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
