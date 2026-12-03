import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListExportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportErrorsRouter = t.router({
  postListExportErrors: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        exportID: z
          .string()
          .regex(/^export-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'List export errors request export id.' }),
      }),
    )
    .output(ListExportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
