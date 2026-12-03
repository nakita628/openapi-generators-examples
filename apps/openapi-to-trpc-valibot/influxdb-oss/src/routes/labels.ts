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
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
                ),
              ),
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
