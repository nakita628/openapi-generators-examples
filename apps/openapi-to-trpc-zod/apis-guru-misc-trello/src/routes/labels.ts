import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const labelsRouter = t.router({
  postLabels: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabel: t.procedure
    .input(
      z.object({
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabel: t.procedure
    .input(
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsIdLabel: t.procedure
    .input(z.object({ idLabel: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoard: t.procedure
    .input(
      z.object({
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoardField: t.procedure
    .input(z.object({ idLabel: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelColor: t.procedure
    .input(
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelName: t.procedure
    .input(
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
