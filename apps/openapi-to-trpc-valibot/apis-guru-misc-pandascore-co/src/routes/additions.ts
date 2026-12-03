import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const additionsRouter = t.router({
  getAdditions: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        type: v.optional(TypeOverAdditionIncidentsSchema),
        since: v.optional(IncidentModifiedAtSchema),
        videogame: v.optional(VideogameOverAdditionIncidentsSchema),
      }),
    )
    .output(AdditionIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
