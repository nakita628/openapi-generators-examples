import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsUsersRouter = t.router({
  postDocumentsUsers: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        query: z
          .string()
          .meta({ description: 'If set, will filter the results by user name.' })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({ description: 'If set, will filter the results to a specific user.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(UserSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
