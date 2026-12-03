import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateApplicationRouter = t.router({
  postCreateApplication: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Application description.'),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Application name.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Application tags.')),
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
