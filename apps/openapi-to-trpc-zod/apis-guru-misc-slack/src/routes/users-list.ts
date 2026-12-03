import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersListRouter = t.router({
  getUsersList: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        include_locale: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          cache_ts: z.int(),
          members: z
            .array(ObjsUserSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          ok: DefsOkTrueSchema,
          response_metadata: ObjsResponseMetadataSchema.exactOptional(),
        })
        .meta({ description: 'Schema for successful response from users.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
