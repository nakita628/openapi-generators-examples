import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinksSchema, PersonSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .array(z.enum(['created_at', 'first_name', 'last_name', 'updated_at']))
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(PersonSchema).exactOptional(), links: LinksSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: PersonSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
