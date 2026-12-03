import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      z.object({
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z.number().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(z.array(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
