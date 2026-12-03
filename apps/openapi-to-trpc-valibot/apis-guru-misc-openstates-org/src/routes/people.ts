import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or id.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Filter by name, case-insensitive match.')),
        ),
        id: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Filter by id, can be specified multiple times for multiple people.'),
        ),
        org_classification: v.optional(
          v.pipe(OrgClassificationSchema, v.description('Filter by current role.')),
        ),
        district: v.optional(v.pipe(v.string(), v.description('Filter by district name.'))),
        include: v.pipe(
          v.optional(v.array(PersonIncludeSchema), []),
          v.description('Additional information to include in response.'),
        ),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 10),
        apikey: v.optional(v.string()),
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
