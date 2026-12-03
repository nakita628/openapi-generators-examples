import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientProfileSchema,
  OperationStatusSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
} from '../components'

const t = initTRPC.create()

export const pamRouter = t.router({
  postPamChat: t.procedure
    .input(PamMessageSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPamProfilesClientClientId: t.procedure
    .input(
      z.object({
        clientId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ClientProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPamProjectsProjectIdCompletionReport: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectCompletionReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
