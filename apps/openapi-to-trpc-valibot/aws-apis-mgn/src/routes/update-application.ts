import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const UpdateApplicationRouter = t.router({
  postUpdateApplication: t.procedure
    .input(
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Application description.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Application name.'),
          ),
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
