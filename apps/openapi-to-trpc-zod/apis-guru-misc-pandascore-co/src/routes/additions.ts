import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
        type: TypeOverAdditionIncidentsSchema.exactOptional(),
        since: IncidentModifiedAtSchema.exactOptional(),
        videogame: VideogameOverAdditionIncidentsSchema.exactOptional(),
      }),
    )
    .output(AdditionIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
