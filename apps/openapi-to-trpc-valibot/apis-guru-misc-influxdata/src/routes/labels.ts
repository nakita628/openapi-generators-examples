import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabels: t.procedure
    .input(v.partial(v.object({ orgID: v.string() })))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(LabelCreateRequestSchema)
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsLabelID: t.procedure
    .input(v.object({ labelID: v.string() }))
    .output(LabelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsLabelID: t.procedure.input(v.object({ labelID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLabelsLabelID: t.procedure
    .input(
      v.object({
        labelID: v.string(),
        name: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
            ),
            v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
          ),
        ),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
