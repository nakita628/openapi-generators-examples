import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(GetExperimentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
    .output(StopExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperiments: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\S]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    )
    .output(ListExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperiments: t.procedure
    .input(
      v.object({
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        experimentTemplateId: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
          v.description('The ID of the experiment template.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the experiment.'),
          ),
        ),
      }),
    )
    .output(StartExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
