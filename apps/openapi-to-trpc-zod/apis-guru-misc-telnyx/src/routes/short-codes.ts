import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, ShortCodeSchema } from '../components'

const t = initTRPC.create()

export const shortCodesRouter = t.router({
  getShortCodes: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[messaging_profile_id]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ShortCodeSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShortCodesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: ShortCodeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShortCodesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        messaging_profile_id: z
          .string()
          .meta({ description: 'Unique identifier for a messaging profile.' }),
      }),
    )
    .output(z.object({ data: ShortCodeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
