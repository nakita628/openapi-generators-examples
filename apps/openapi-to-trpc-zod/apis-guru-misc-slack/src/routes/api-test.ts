import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const apiTestRouter = t.router({
  getApiTest: t.procedure
    .input(z.object({ error: z.string().exactOptional(), foo: z.string().exactOptional() }))
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) => ['ok'].includes(key) || z.object({}).safeParse(value).success,
          ),
        )
        .meta({ description: 'Schema for successful response api.test method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
