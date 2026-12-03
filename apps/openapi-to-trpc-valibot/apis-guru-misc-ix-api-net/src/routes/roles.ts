import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          name: v.string(),
          contact: v.string(),
        }),
      ),
    )
    .output(v.array(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
        name: v.optional(v.string()),
      }),
    )
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
