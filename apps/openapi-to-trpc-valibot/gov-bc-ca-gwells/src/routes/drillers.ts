import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PersonListSchema, PersonNameSchema } from '../components'

const t = initTRPC.create()

export const drillersRouter = t.router({
  getDrillers: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(PersonListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersNames: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .output(v.array(PersonNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersPersonGuidFiles: t.procedure
    .input(v.object({ person_guid: v.string() }))
    .output(
      v.partial(
        v.object({
          private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
          public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
