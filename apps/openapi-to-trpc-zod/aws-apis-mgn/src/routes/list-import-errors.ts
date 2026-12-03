import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListImportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportErrorsRouter = t.router({
  postListImportErrors: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        importID: z
          .string()
          .regex(/^import-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'List import errors request import id.' }),
      }),
    )
    .output(ListImportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
