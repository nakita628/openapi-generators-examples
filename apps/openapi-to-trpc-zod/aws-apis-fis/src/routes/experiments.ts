import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetExperimentResponseSchema,
  ListExperimentsResponseSchema,
  StartExperimentResponseSchema,
  StopExperimentResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const experimentsRouter = t.router({
  getExperimentsId: t.procedure
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(GetExperimentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentsId: t.procedure
    .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
    .output(StopExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperiments: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
      }),
    )
    .output(ListExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperiments: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/[\S]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        experimentTemplateId: z
          .string()
          .regex(/[\S]+/)
          .max(64)
          .meta({ description: 'The ID of the experiment template.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the experiment.' })
          .exactOptional(),
      }),
    )
    .output(StartExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
