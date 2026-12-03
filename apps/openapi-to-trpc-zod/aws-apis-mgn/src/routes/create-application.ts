import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateApplicationRouter = t.router({
  postCreateApplication: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Application description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Application name.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Application tags.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
