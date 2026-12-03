import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  getPropertiesAccounts: t.procedure
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Property group details' })
                  .exactOptional(),
                isComputed: z.boolean(),
                label: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Properties details' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesUsers: t.procedure
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Property group details' })
                  .exactOptional(),
                isComputed: z.boolean(),
                label: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Properties details' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
