import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeletionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverDeletionIncidentsSchema,
  VideogameOverDeletionIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const deletionsRouter = t.router({
  getDeletions: t.procedure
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
        type: TypeOverDeletionIncidentsSchema.exactOptional(),
        since: IncidentModifiedAtSchema.exactOptional(),
        videogame: VideogameOverDeletionIncidentsSchema.exactOptional(),
      }),
    )
    .output(DeletionIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
