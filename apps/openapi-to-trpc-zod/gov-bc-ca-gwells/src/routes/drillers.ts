import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PersonListSchema, PersonNameSchema } from '../components'

const t = initTRPC.create()

export const drillersRouter = t.router({
  getDrillers: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(z.array(PersonListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersNames: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(PersonNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersPersonGuidFiles: t.procedure
    .input(z.object({ person_guid: z.string() }))
    .output(
      z.object({
        private: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
        public: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
