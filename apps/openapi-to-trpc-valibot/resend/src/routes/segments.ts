import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  UpdateSegmentResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListSegmentsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSegments: t.procedure
    .input(CreateSegmentOptionsSchema)
    .output(CreateSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetSegmentResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSegmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSegmentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the segment.')),
      }),
    )
    .output(UpdateSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsIdContacts: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
