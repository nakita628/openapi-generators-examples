import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChangeIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverChangeIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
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
        type: TypeOverChangeIncidentsSchema.exactOptional(),
        since: IncidentModifiedAtSchema.exactOptional(),
        videogame: VideogameOverChangeIncidentsSchema.exactOptional(),
      }),
    )
    .output(ChangeIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
