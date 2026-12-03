import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(
      z
        .object({
          apiKey: z.string().meta({ description: 'Depricated', deprecated: true }).exactOptional(),
          contactInfo: z
            .object({
              apiKey: z
                .string()
                .meta({ description: 'Depricated', deprecated: true })
                .exactOptional(),
              contactInfo: z
                .lazy(
                  () =>
                    Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                )
                .exactOptional(),
              createDate: z.iso.datetime({ offset: true }).exactOptional(),
              deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
              id: z.int(),
              merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
              name: z.string().exactOptional(),
              status: z.boolean().exactOptional(),
              updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
              updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
              username: z.string().exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          createDate: z.iso.datetime({ offset: true }).exactOptional(),
          deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
          id: z.int(),
          merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
          name: z.string().exactOptional(),
          status: z.boolean().exactOptional(),
          updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
          updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
          username: z.string().exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
