import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PersonSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetInfoRouter = t.router({
  getRestMethodFlickrPeopleGetInfo: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        user_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(z.object({ person: PersonSchema.exactOptional(), stat: StatSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
