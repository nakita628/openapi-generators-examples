import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
  UpdateTopicResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListTopicsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopics: t.procedure
    .input(CreateTopicOptionsSchema)
    .output(CreateTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetTopicResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTopicsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTopicsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the topic. Max 50 characters.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('A description of the topic. Max 200 characters.'),
          ),
        ),
        visibility: v.optional(
          v.pipe(v.picklist(['public', 'private']), v.description('The visibility of the topic.')),
        ),
      }),
    )
    .output(UpdateTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
