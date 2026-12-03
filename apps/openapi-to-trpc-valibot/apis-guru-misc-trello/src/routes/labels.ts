import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const labelsRouter = t.router({
  postLabels: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabel: t.procedure
    .input(
      v.object({
        idLabel: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabel: t.procedure
    .input(
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsIdLabel: t.procedure
    .input(v.object({ idLabel: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoard: t.procedure
    .input(
      v.object({
        idLabel: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoardField: t.procedure
    .input(v.object({ idLabel: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelColor: t.procedure
    .input(
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelName: t.procedure
    .input(
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
