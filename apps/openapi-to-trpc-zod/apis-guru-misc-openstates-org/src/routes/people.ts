import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or id.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter by name, case-insensitive match.' })
          .exactOptional(),
        id: z
          .array(z.string())
          .default([])
          .meta({
            description: 'Filter by id, can be specified multiple times for multiple people.',
          })
          .exactOptional(),
        org_classification: OrgClassificationSchema.meta({
          description: 'Filter by current role.',
        }).exactOptional(),
        district: z.string().meta({ description: 'Filter by district name.' }).exactOptional(),
        include: z
          .array(PersonIncludeSchema)
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(10).exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
