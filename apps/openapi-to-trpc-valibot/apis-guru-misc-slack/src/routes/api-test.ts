import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const apiTestRouter = t.router({
  getApiTest: t.procedure
    .input(v.partial(v.object({ error: v.string(), foo: v.string() })))
    .output(
      v.pipe(
        v.pipe(
          v.looseObject({ ok: DefsOkTrueSchema }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) => ['ok'].includes(key) || v.safeParse(v.object({}), value).success,
            ),
          ),
        ),
        v.description('Schema for successful response api.test method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
