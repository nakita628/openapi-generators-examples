import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PersonSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPeopleGetInfoRouter = t.router({
  getRestMethodFlickrPeopleGetInfo: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      }),
    )
    .output(v.partial(v.object({ person: PersonSchema, stat: StatSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
