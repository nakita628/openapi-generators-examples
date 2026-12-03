import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabels: t.procedure
    .input(z.object({ orgID: z.string().exactOptional() }))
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
    .input(z.object({ labelID: z.string() }))
    .output(LabelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsLabelID: t.procedure.input(z.object({ labelID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLabelsLabelID: t.procedure
    .input(
      z.object({
        labelID: z.string(),
        name: z.string().exactOptional(),
        properties: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
              }),
          )
          .meta({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] })
          .exactOptional(),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
